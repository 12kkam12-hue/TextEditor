#include "../core/analysis/TextUtils.h"

#include <cassert>
#include <string>

int main() {
    TextUtils utils;

    auto positions = utils.search("Hello World Hello", "Hello", true);
    assert(positions.size() == 2);
    assert(positions[0] == 0);
    assert(positions[1] == 12);

    positions = utils.search("Hi hi", "hi", false);
    assert(positions.size() == 2);
    assert(positions[0] == 0);
    assert(positions[1] == 3);

    positions = utils.search("aaaa", "aa", true);
    assert(positions.size() == 2);
    assert(positions[0] == 0);
    assert(positions[1] == 2);

    assert(utils.search("abc", "z", true).empty());

    assert(utils.replace("a a", "a", "b", false, true) == "b a");
    assert(utils.replace("Hi Hi", "Hi", "OK", true, true) == "OK OK");
    assert(utils.replace("abc", "b", "", true, true) == "ac");

    assert(utils.countWords("Hi A\nB\tC") == 4);
    assert(utils.countCharacters("Hi A\nB\tC") == 9);
    assert(utils.countLines("") == 0);
    assert(utils.countLines("one\ntwo") == 2);
    assert(utils.countSpaces("A\t B") == 1);

    auto table = utils.wordFrequency("Hi Hi hi Hi!");

    assert(table.getFrequency("Hi") == 2);
    assert(table.getFrequency("hi") == 1);
    assert(table.getFrequency("Hi!") == 1);
    assert(table.getFrequency("missing") == 0);
    assert(table.entries().size() == 3);

   
    HashTable collisionTable;

    for (int i = 0; i < 102; ++i) {
        collisionTable.insertWord("word" + std::to_string(i));
    }

    collisionTable.insertWord("word17");

    assert(collisionTable.entries().size() == 102);
    assert(collisionTable.getFrequency("word17") == 2);
    assert(collisionTable.getFrequency("word18") == 1);

    return 0;
}
