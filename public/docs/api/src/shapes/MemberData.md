# MemberData

<p>One person's membership of one organization.</p>

Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>user</code> | <code>user</code> | [UserProfile](../shapes/UserProfile.md) | Yes | — | — | <p>The member's profile.</p>  |
| <code>status</code> | <code>status</code> | [MemberStatus](../shapes/MemberStatus.md) | Yes | — | — | <p>Whether the member can use this organization.</p>  |
| <code>createdAt</code> | <code>createdAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When this person joined.</p>  |
| <code>updatedAt</code> | <code>updatedAt</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>When their membership last changed. Using the organization is not a change; see <code>lastUsedAt</code> for that.</p>  |
| <code>lastUsedAt</code> | <code>lastUsedAt</code> | [DateTime](../shapes/DateTime.md) | No | — | — | <p>When this person last made a request to this organization, or absent if they never have — the question behind deciding whether someone who has gone quiet still needs their access.</p> <p>Counts every call made to this organization's API while the person's membership is active, including queries, whether or not the roles permitted it. A call refused because the membership is suspended is not counted. Does not count signing in, or calls that are not about this organization. Updated at most once an hour, so activity moments ago may not show yet: treat it as evidence of use, not as a precise last-seen time.</p>  |
