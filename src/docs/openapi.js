export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Local URL Shortener API",
    version: "1.0.0",
    description: "Local-first backend portfolio API for creating short URLs, redirecting visitors, and viewing basic analytics."
  },
  servers: [
    {
      url: process.env.PUBLIC_BASE_URL || "http://localhost:3000"
    }
  ],
  components: {
    securitySchemes: {
      ApiKeyAuth: {
        type: "apiKey",
        in: "header",
        name: "x-api-key"
      }
    },
    schemas: {
      CreateLinkRequest: {
        type: "object",
        required: ["url"],
        properties: {
          url: {
            type: "string",
            format: "uri",
            example: "https://example.com/articles/backend-roadmap"
          },
          customCode: {
            type: "string",
            example: "backend101"
          }
        }
      },
      LinkResponse: {
        type: "object",
        properties: {
          id: { type: "string" },
          code: { type: "string", example: "backend101" },
          url: { type: "string", example: "https://example.com/articles/backend-roadmap" },
          shortUrl: { type: "string", example: "http://localhost:3000/backend101" },
          clicks: { type: "integer", example: 0 },
          createdAt: { type: "string", format: "date-time" }
        }
      },
      AnalyticsResponse: {
        allOf: [
          { $ref: "#/components/schemas/LinkResponse" },
          {
            type: "object",
            properties: {
              updatedAt: { type: "string", format: "date-time" },
              recentVisits: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "string" },
                    ip: { type: "string", nullable: true },
                    referrer: { type: "string", nullable: true },
                    userAgent: { type: "string", nullable: true },
                    createdAt: { type: "string", format: "date-time" }
                  }
                }
              }
            }
          }
        ]
      },
      ErrorResponse: {
        type: "object",
        properties: {
          error: { type: "string" },
          message: { type: "string" }
        }
      }
    }
  },
  paths: {
    "/health": {
      get: {
        summary: "Health check",
        responses: {
          "200": {
            description: "API is running"
          }
        }
      }
    },
    "/api/links": {
      post: {
        summary: "Create a short link",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateLinkRequest" }
            }
          }
        },
        responses: {
          "201": {
            description: "Short link created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LinkResponse" }
              }
            }
          },
          "400": {
            description: "Invalid request"
          },
          "409": {
            description: "Custom code already exists"
          }
        }
      }
    },
    "/{code}": {
      get: {
        summary: "Redirect to original URL",
        parameters: [
          {
            in: "path",
            name: "code",
            required: true,
            schema: { type: "string" },
            example: "backend101"
          }
        ],
        responses: {
          "302": {
            description: "Redirect to original URL"
          },
          "404": {
            description: "Short link not found"
          }
        }
      }
    },
    "/api/links/{code}": {
      get: {
        summary: "View link analytics",
        security: [{ ApiKeyAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "code",
            required: true,
            schema: { type: "string" },
            example: "backend101"
          }
        ],
        responses: {
          "200": {
            description: "Link analytics",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AnalyticsResponse" }
              }
            }
          },
          "401": {
            description: "Missing or invalid API key"
          },
          "404": {
            description: "Short link not found"
          }
        }
      },
      delete: {
        summary: "Delete short link",
        security: [{ ApiKeyAuth: [] }],
        parameters: [
          {
            in: "path",
            name: "code",
            required: true,
            schema: { type: "string" },
            example: "backend101"
          }
        ],
        responses: {
          "204": {
            description: "Short link deleted"
          },
          "401": {
            description: "Missing or invalid API key"
          },
          "404": {
            description: "Short link not found"
          }
        }
      }
    }
  }
};
