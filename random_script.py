import random
import string
from datetime import datetime, timedelta

def generate_random_string(length=10):
    """Generate a random string of specified length."""
    return ''.join(random.choices(string.ascii_letters + string.digits, k=length))

def generate_random_numbers(count=10, min_val=1, max_val=100):
    """Generate a list of random numbers."""
    return [random.randint(min_val, max_val) for _ in range(count)]

def random_date_range(days=30):
    """Generate a random date within the last N days."""
    today = datetime.now()
    random_days = random.randint(0, days)
    return today - timedelta(days=random_days)

def shuffle_list(items):
    """Shuffle a list randomly."""
    shuffled = items.copy()
    random.shuffle(shuffled)
    return shuffled

def random_choice_from_list(items, k=1):
    """Randomly select k items from a list."""
    return random.choices(items, k=k)

if __name__ == "__main__":
    print("=== Random Python Script ===\n")
    
    print("Random String (length 15):", generate_random_string(15))
    print("Random Numbers (1-100):", generate_random_numbers(5))
    print("Random Date:", random_date_range(60).strftime("%Y-%m-%d"))
    
    colors = ["red", "green", "blue", "yellow", "purple", "orange"]
    print("Shuffled Colors:", shuffle_list(colors))
    print("Random 3 Colors:", random_choice_from_list(colors, k=3))
    
    print("\n=== Dice Roller ===")
    dice_rolls = [random.randint(1, 6) for _ in range(3)]
    print(f"Rolling 3 dice: {dice_rolls} (Total: {sum(dice_rolls)})")
