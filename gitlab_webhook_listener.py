from flask import Flask, request, jsonify
import subprocess
import os

app = Flask(__name__)

# Path to your sync script
SYNC_SCRIPT = "/home/user/gitlab-sync/sync_mirror.sh"

@app.route("/gitlab/webhook", methods=["POST"])
def handle_gitlab_webhook():
    """Handles incoming GitLab webhooks and triggers mirror sync on 'success' pipeline status."""
    event_type = request.headers.get("X-Gitlab-Event")
    
    try:
        payload = request.get_json()
    except Exception as e:
        print(f"❌ Error parsing JSON payload: {e}")
        return "Invalid JSON", 400

    print(f"📬 Received event: {event_type}")

    if event_type == "Pipeline Hook":
        object_attributes = payload.get("object_attributes", {})
        
        # Get the pipeline status using the correct GitLab key ("status")
        trigger_pipeline_status = object_attributes.get("status")
        ref = object_attributes.get("ref")
        
        final_statuses = ["success", "failed", "canceled", "skipped"]

        print(f"DEBUG: Extracted status: {trigger_pipeline_status}")
        
        # --- CORE LOGIC: ONLY PROCEED IF STATUS IS 'success' ---
        # This conditional ensures the script is triggered ONLY if the pipeline passes.
        if trigger_pipeline_status == "success":
            print(f"✅ Pipeline succeeded. Triggering mirror sync for branch: {ref}")
            
            try:
                # Execute the sync script, passing the status as $1
                result = subprocess.run(
                    ["/bin/bash", SYNC_SCRIPT, trigger_pipeline_status],
                    capture_output=True,
                    text=True,
                    env=os.environ.copy() 
                )
                
                print(f"✅ Script executed. Return Code: {result.returncode}")
                
                if result.returncode != 0:
                    print(f"⚠️ sync_mirror.sh failed with exit code {result.returncode}")
                    print("    Script Errors:\n", result.stderr.strip())
                    return f"Sync script failed (Exit Code {result.returncode})", 200
                
                print("    Script Output:\n", result.stdout.strip())
                return "Sync triggered and completed successfully", 200
            
            except Exception as e:
                print(f"❌ CRITICAL: Failed to execute script: {e}")
                return "Error executing sync script on listener server", 500

        # Handle non-success final statuses (failed, canceled, skipped)
        elif trigger_pipeline_status in final_statuses:
             print(f"🛑 Pipeline status is '{trigger_pipeline_status}'. Sync skipped.")
             return "Event ignored (Pipeline finished but not successful)", 200

        # Ignore non-final statuses (pending, running, manual, etc.)
        else:
            print(f"⚙️ Ignoring non-final status: {trigger_pipeline_status}")
            return "Event ignored (Pipeline not finished or not success)", 200

    return "Event ignored (Not a Pipeline Hook)", 200

if __name__ == "__main__":
    print(f"Listener starting, expecting sync script at: {SYNC_SCRIPT}")
    app.run(host="0.0.0.0", port=5000)