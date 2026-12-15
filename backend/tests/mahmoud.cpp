#include "../core/history/History.h"
#include <cassert>
int main() {
    History h;
    h.saveAction({0,"","Hi"});
    auto a=h.undo();
    assert(a.newText=="Hi" && h.canRedo());
    h.saveAction({0,"","Bye"});
    assert(!h.canRedo());
}
