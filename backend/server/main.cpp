#include "httplib.h"
#include <iostream>
void registerRoutes(httplib::Server&);
int main() {
    httplib::Server server;
    registerRoutes(server);
    std::cout << "Starting on http://127.0.0.1:8080\n";
    return server.listen("127.0.0.1", 8080) ? 0 : 1;
}
