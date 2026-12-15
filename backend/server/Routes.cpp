#include "httplib.h"
#include "json.hpp"
void registerRoutes(httplib::Server& server) {
    server.Get("/api/health", [](const httplib::Request&, httplib::Response& res) {
        nlohmann::json body = {{"success",true},{"message","Server is running"}};
        res.set_content(body.dump(),"application/json");
    });
    // Hazem: register the other 13 routes after agreeing on Editor methods.
}
