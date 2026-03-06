import sys

def main():
    """
    Simple Budget Tracker - Task 01, 02 & 03
    - Task 01: Basic input and subtraction.
    - Task 02: Warning message for low funds.
    - Task 03: Infinite loop with 'done' exit condition.
    """
    
    print("="*40)
    print(" BUDGET TRACKER (LKR) ")
    print("="*40)
    
    try:
        # [Task 01] Ask user for total monthly budget
        total_budget = float(input("Enter your Monthly Budget (LKR): "))
        balance = total_budget
    except ValueError:
        print("Invalid input! Please enter numbers only.")
        return

    print("\nEnter expenses. Type 'done' to stop entering.")

    # [Task 03] Extend the program with a while loop
    while True:
        entry = input("\nEnter expense or type 'done': ").strip().lower()
        
        # [Task 03] Stop entering when they type "done"
        if entry == "done":
            break
            
        try:
            # [Task 01] Subtract expenses from total budget
            expense = float(entry)
            balance -= expense
            
            # [Task 01] Display remaining balance
            print(f"Recorded. Current Balance: {balance:,.2f} LKR")
            
            # [Task 02] If balance < 500 LKR → Print: “Warning: Low Funds”
            if balance < 500:
                print("⚠️ Warning: Low Funds")
                
        except ValueError:
            print("Error: Please enter a valid numerical amount.")

    # Final Summary
    print("\n" + "="*40)
    print(" FINAL SUMMARY ")
    print("="*40)
    print(f"Initial Budget:  {total_budget:,.2f} LKR")
    print(f"Final Balance:   {balance:,.2f} LKR")
    print("="*40)
    print("Thank you for using the Budget Tracker!")

if __name__ == "__main__":
    main()
