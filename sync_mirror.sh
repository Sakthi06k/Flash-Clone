#!/bin/bash
#
# sync_mirror.sh
#
# Executes a git mirror synchronization and sends a structured log entry to Google Cloud Logging.
# This script accepts one argument: the GitLab pipeline status that triggered the execution.
#
# Usage: /bin/bash sync_mirror.sh [pipeline_status]
#

# --- Configuration ---
LOG_NAME="mirror-sync-log"
REPO_NAME="devops_dynamos"
MIRROR_PATH="/mnt/filestore-mirror/devops_dynamos.git"

# Get the pipeline status passed from the webhook listener
PIPELINE_STATUS="${1:-unknown}" # Default to 'unknown' if no argument is passed

# Use the correct argument name for newer gcloud versions
RESOURCE_ARG="--monitored-resource-type=gce_instance"

# --- Main Sync Logic ---
START_TIME=$(date +%s%3N) # Start time in milliseconds

# Ensure we are in the mirror path
if [ ! -d "$MIRROR_PATH" ]; then
    EXIT_CODE=1
    SYNC_STATUS="FAILURE"
    SEVERITY="CRITICAL"
    MESSAGE="❌ CRITICAL: Mirror path not found at $MIRROR_PATH"
else
    cd "$MIRROR_PATH" || {
        EXIT_CODE=$?
        SYNC_STATUS="FAILURE"
        SEVERITY="ERROR"
        MESSAGE="❌ Git mirror synchronization failed: Cannot change directory to $MIRROR_PATH"
    }

    # If cd was successful, execute the fetch command
    if [ $? -eq 0 ]; then
        git fetch --prune --all
        EXIT_CODE=$?
        
        # Determine status and severity based on git fetch exit code
        if [ $EXIT_CODE -eq 0 ]; then
            SEVERITY="INFO"
            SYNC_STATUS="SUCCESS"
            MESSAGE="✅ Git mirror synchronization succeeded."
        else
            SEVERITY="ERROR"
            SYNC_STATUS="FAILURE"
            MESSAGE="❌ Git mirror synchronization failed! Git Exit Code: ${EXIT_CODE}"
        fi
    fi
fi

END_TIME=$(date +%s%3N) # End time in milliseconds
# Calculate duration safely, defaulting to 0 if END_TIME or START_TIME are not numeric
DURATION_MS=$((END_TIME - START_TIME))
[ $DURATION_MS -lt 0 ] && DURATION_MS=0

# --- Structured Logging (P1 Implementation) ---

# 1. CRITICAL: Use printf to construct the JSON payload as a single, clean line.
# Include the pipeline status that triggered the event for context.
JSON_PAYLOAD=$(printf '{"status": "%s", "repo_name": "%s", "duration_ms": %d, "exit_code": %d, "message": "%s", "trigger_pipeline_status": "%s"}' \
    "$SYNC_STATUS" \
    "$REPO_NAME" \
    "$DURATION_MS" \
    "$EXIT_CODE" \
    "$MESSAGE" \
    "$PIPELINE_STATUS")

# 2. Write the Structured Log to Cloud Logging (using the successful positional argument format)
gcloud logging write "$LOG_NAME" "$JSON_PAYLOAD" \
    --payload-type="json" \
    --severity="$SEVERITY" \
    "$RESOURCE_ARG" \
    --quiet

echo "$MESSAGE (Duration: $((DURATION_MS / 1000))s, Triggered by Pipeline: $PIPELINE_STATUS)"

# Exit with the git command's status code to signal success/failure locally
exit $EXIT_CODE