Solution idea
1. I'll have 2 pointer, first is header, second is  checking position.
2. Header is start position that Superman will place the roof, check is current index that we checking if the chicken can be covered by current header.
3. Next we will went through check position, until the header not cover the checking position.
4. If the checking is covered we can added one to counter, or else we just remove one that determine the current head is move.
5. The reason we can remove one and continue counte is that the remain counter would be still contained by next counter since it will be more near to what previous header covered.

The performance of this algorithm will be O(2n) = O(n)