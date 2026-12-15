#include "../core/text/LinkedList.h"
#include <cassert>
int main() {
    LinkedList t;
    t.insert(0,"abc");
    t.insert(1,"X");
    assert(t.getText()=="aXbc");
    auto removed=t.remove(1,1);
    assert(removed=="X" && t.getText()=="abc");
}
