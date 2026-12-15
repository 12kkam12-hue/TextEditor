#pragma once
#include <string>
#include "Stack.h"
struct Action {
    int position;
    std::string oldText;
    std::string newText;
};

class History {
public:
    void saveAction(const Action& action);
    Action undo();
    Action redo();
    bool canUndo() const;
    bool canRedo() const;
    void clear();
private:
    Stack<Action> undoStack, redoStack;
};
