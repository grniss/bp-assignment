actions = input("Input:")

if len(actions) == 0:
    print("Good boy")
    exit()

if actions[0] == "R":
    print("Bad Boy")
    exit()

counter = 0
for char in actions:
    if char == "S":
        counter += 1
    else:
        counter = max(counter - 1, 0)

if counter > 0:
    print("Bad Boy")
else:
    print("Good Boy")
