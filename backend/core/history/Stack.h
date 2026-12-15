#pragma once
template<typename T> class Stack {
public:
    void push(const T& value);
    T pop();
    bool empty() const;
    void clear();
    // Mahmoud: implement template methods here, with storage and cleanup.
};
