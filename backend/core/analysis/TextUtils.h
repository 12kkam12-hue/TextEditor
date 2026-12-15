#pragma once
#include <string>
#include <vector>
#include "HashTable.h"
class TextUtils {
public:
    std::vector<int> search(const std::string& text,
        const std::string& query, bool caseSensitive);
    std::string replace(const std::string& text,
        const std::string& oldText, const std::string& newText,
        bool replaceAll, bool caseSensitive);
    int countWords(const std::string& text);
    int countCharacters(const std::string& text);
    int countLines(const std::string& text);
    int countSpaces(const std::string& text);
    HashTable wordFrequency(const std::string& text);
private:
    // TODO: shared analysis helpers
};
