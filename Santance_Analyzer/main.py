# Counters (ONLY 3 REQUIRED)
length = 0
words = 0
vowels = 0

in_word = False
vowel_list = "aeiouAEIOU"

print("Enter characters one by one (end with '.'):")

while True:
    c = input("Character: ")

    if c == ".":
        break

    # Count length
    length += 1

    # Count vowels
    if c in vowel_list:
        vowels += 1

    # Count words
    if c != " ":
        if not in_word:
            words += 1
            in_word = True
    else:
        in_word = False

# Output results
print("Length:", length)
print("Words:", words)
print("Vowels:", vowels)