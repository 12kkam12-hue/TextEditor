#pragma once
#include <string>
#include <utility>
#include <vector>
class HashTable {
public:
    void insertWord(const std::string& word);
    int getFrequency(const std::string& word) const;
    std::vector<std::pair<std::string,int>> entries() const;
    // Ziad: add buckets, collision handling and safe return-by-value.
};
