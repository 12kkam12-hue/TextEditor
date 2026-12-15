#include "../core/analysis/TextUtils.h"
#include <cassert>
int main() {
    TextUtils utils;
    auto positions=utils.search("Hello World Hello","Hello",true);
    assert((positions==std::vector<int>{0,12}));
}
