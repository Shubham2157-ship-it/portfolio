#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

// Function to draw the YES / NO grid
void drawGrid(int result) {
    printf("\n        NO       |       YES      \n");
    printf("                 |                \n");
    
    if (result == 1) {
        // Pencil points towards YES (top-right / bottom-left diagonal)
        printf("               / | /              \n");
        printf("   ------------  +  ------------  \n");
        printf("              /  | /              \n");
    } else if (result == 0) {
        // Pencil points towards NO (top-left / bottom-right diagonal)
        printf("              \\  | \\              \n");
        printf("   ------------  +  ------------  \n");
        printf("               \\ | \\              \n");
    } else {
        // Balanced starting cross
        printf("                 |                \n");
        printf("   --------------+--------------  \n");
        printf("                 |                \n");
    }
    
    printf("                 |                \n");
    printf("       YES       |       NO       \n\n");
}

int main() {
    char question[200];
    int answer;

    // Seed the random number generator using current time
    srand(time(0));

    printf("=========================================\n");
    printf("      CHARLIE CHARLIE CHALLENGE (C)      \n");
    printf("=========================================\n");
    printf("Rules:\n");
    printf("1. Start by asking: Charlie, Charlie, are you there?\n");
    printf("2. Type 'quit' or ask 'can we stop' to exit.\n");

    drawGrid(-1); // Show initial balanced pencil

    while (1) {
        printf("Ask Charlie a Yes/No question: ");
        fgets(question, sizeof(question), stdin);

        // Remove trailing newline character from fgets
        question[strcspn(question, "\n")] = 0;

        // Check if user wants to stop
        if (strcmp(question, "quit") == 0 || strstr(question, "stop") != NULL) {
            printf("\nCharlie says: YES (Goodbye!)\n");
            drawGrid(1);
            break;
        }

        // Ignore empty inputs
        if (strlen(question) == 0) {
            continue;
        }

        // Generate random 0 (NO) or 1 (YES)
        answer = rand() % 2;

        printf("\n*The top pencil slowly rotates...*\n");
        drawGrid(answer);

        if (answer == 1) {
            printf(">> Charlie moved to: YES <<\n\n");
        } else {
            printf(">> Charlie moved to: NO <<\n\n");
        }
    }

    return 0;
}