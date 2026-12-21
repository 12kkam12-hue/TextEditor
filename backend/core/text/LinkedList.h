#pragma once
#include <string>

class LinkedList {
private:
    struct Node {
        char32_t value;
        Node* prev = nullptr;
        Node* next = nullptr;
    };

    Node* head = nullptr;
    Node* tail = nullptr;
    int length16 = 0;

public:
    LinkedList() = default;
    LinkedList(const LinkedList&) = delete;
    LinkedList& operator=(const LinkedList&) = delete;
    ~LinkedList();

    void insert(int position, const std::string& text);
    std::string remove(int position, int length);
    std::string getText() const;
    int getLength() const;
    void clear();
};
