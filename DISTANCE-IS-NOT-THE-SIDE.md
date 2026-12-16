# A step inside and a step outside are not the same place

Band 10 to 20. Both edges are inside.

| Price | Side | Distance to the nearer edge |
| --- | --- | --- |
| 9 | below | `-1` |
| 10 | inside | `0` |
| 11 | inside | `1` |
| 15 | inside | `5` |
| 21 | above | `-1` |

`1` and `-1` are the same number of steps. One is inside. One is outside. Dropping the sign turns a price that has left the band into a price that is still in it.

`nearerEdge` names the edge. At 15 the two edges are equally far: a tie. At 14 the low is nearer. At 9 you have crossed the low, so the nearer edge is still the low. At 21 it is the high.

The width of this band is `10`. That is not the cover multiple from [wax-alcor-v2-range-optimizer](https://github.com/pixel-journey/wax-alcor-v2-range-optimizer). A label of `inside` is not a fee, and it is not an instruction to move a position.
