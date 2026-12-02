# RecoveryFailureReason

<p>Why backup, scheduled backup, or restore work failed.
This enum is open: new values can be added, so keep a value you do not know.</p>

Type: <code>enum</code>.

## Values

| Name | Wire value | Description |
|---|---|---|
| <code>SOURCE_UNAVAILABLE</code> | <code>&quot;sourceUnavailable&quot;</code> | <p>The source is unavailable. Select an available source and retry.</p>  |
| <code>HISTORY_EXPIRED</code> | <code>&quot;historyExpired&quot;</code> | <p>The selected history state lapsed before the restore could copy it. Select a newer state or restore from a backup.</p>  |
| <code>HISTORY_UNAVAILABLE</code> | <code>&quot;historyUnavailable&quot;</code> | <p>The history could not be read during the restore. Retry when it is available and contact support if the failure persists.</p>  |
| <code>TARGET_REGION_UNAVAILABLE</code> | <code>&quot;targetRegionUnavailable&quot;</code> | <p>The selected target region is unavailable or restricted. Choose another region.</p>  |
| <code>QUOTA_EXCEEDED</code> | <code>&quot;quotaExceeded&quot;</code> | <p>A resource or storage quota prevented completion. Free capacity or request a quota increase before retrying.</p>  |
| <code>ACCESS_REVOKED</code> | <code>&quot;accessRevoked&quot;</code> | <p>Required access was revoked. Restore the required access before retrying.</p>  |
| <code>TARGET_CONFLICT</code> | <code>&quot;targetConflict&quot;</code> | <p>The target could not be created. Check the target or choose another name before retrying.</p>  |
| <code>INTERNAL_ERROR</code> | <code>&quot;internalError&quot;</code> | <p>Leyline could not complete the work. Retry and contact support if the failure persists.</p>  |
