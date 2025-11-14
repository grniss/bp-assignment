n, k = [int(part) for part in input("n k:").split(" ")]

positions = [int(pos) for pos in input("positions:").split(" ")]

head_index = 0
check_index = 1
counter = 1
maximum = 1
while check_index < len(positions) and len(positions) - head_index > maximum:
    head = positions[head_index]
    check = positions[check_index]
    if check - head <= k:
        counter += 1
        check_index += 1
    else:
        maximum = max(counter, maximum)
        counter -= 1
        head_index += 1

maximum = max(maximum, counter)

print(maximum)
