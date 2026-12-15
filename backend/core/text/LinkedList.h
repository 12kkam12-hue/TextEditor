#pragma once
#include <string>
class LinkedList {
public:
    void insert(int position, const std::string& text);
    std::string remove(int position, int length);
    std::string getText() const;
    int getLength() const;
    void clear();
private:
    // TODO: Node, head, tail and memory management
};
