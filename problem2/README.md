Solution idea
1. First edge case is that string is empty, so this is consider as Good Boy as there are no any shoot.
2. Second edge case to check is if that Boss Baby is shoot before the kid, the other cases every Boss Baby shot can be considered as revenge.
3. Now we only need to focus if that Boss Baby can revenge all shot
    - I have counter to count how many shot need to be revenge in that time.
    - I do max(0, counter - 1) when Boss Baby do revenge, so the counter won't be error when there are more revenge shot than attack.

The performance of this algorithm will be O(n)