# ListBusiestGraphsOutput


Type: <code>structure</code>.

## Members

| Member | Wire location | Type | Required | Default | Constraints | Description |
|---|---|---|---|---|---|---|
| <code>startsAfter</code> | <code>startsAfter</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The inclusive start of the reported time window, widened to a whole period.</p>  |
| <code>startsBefore</code> | <code>startsBefore</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>The exclusive end of the reported time window.</p>  |
| <code>completeBefore</code> | <code>completeBefore</code> | [DateTime](../shapes/DateTime.md) | Yes | — | — | <p>Periods starting before this instant are final in normal operation: they have received all of their traffic. A delivery delayed by a fault can still add to one afterwards.</p>  |
| <code>graphs</code> | <code>graphs</code> | [BusiestGraphList](../shapes/BusiestGraphList.md) | Yes | — | length: <code>{&quot;max&quot;:25,&quot;min&quot;:null}</code> | <p>The busiest graphs, busiest first by <code>sortBy</code>; ties are ordered by graph id. At most <code>maxResults</code>.</p>  |
| <code>rankingExact</code> | <code>rankingExact</code> | [RankingExact](../shapes/RankingExact.md) | Yes | — | — | <p>Whether <code>graphs</code> is certainly the organization's true ranking. It is false when, in some period of the window, the organization had more active graphs than are ranked: the figures of the graphs returned are still exact, but a graph whose traffic was spread thinly over many periods can be missing.</p>  |
