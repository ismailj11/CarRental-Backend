import swaggerAutogen from "swagger-autogen";
import { resolve } from "node:path";

export async function GenerateSwagger() {

    const doc = {
        info: {
            title: "CarRental API",
            version: "1.0.0",
            description: "Car Rental Management System"
        },

        servers: [
            {
                url: "http://localhost:3000"
            }
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        },

        security: [{ bearerAuth: [] }]
    };

    const result = await swaggerAutogen({
        openapi: "3.0.0",
        writeOutputFile: false
    })(
        "./swagger.json",
        [resolve(__dirname, "../server.ts").replace(/\\/g, "/")],
        doc
    );

    if (!result || !result.success) {
        throw new Error("Swagger generation failed");
    }

    const spec = result.data;

    function AddBody(
        path: string,
        method: "post" | "put",
        properties: Record<string, object>,
        required: string[]
    ) {
        const operation = spec.paths[path]?.[method];

        if (operation) {
            operation.requestBody = {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties,
                            required
                        }
                    }
                }
            };
        }
    }

    function AllowAnonymous(
        path: string,
        method: "get" | "post"
    ) {
        const operation = spec.paths[path]?.[method];

        if (operation) {
            operation.security = [];
        }
    }

    const string = { type: "string" };
    const integer = { type: "integer", format: "int32" };
    const decimal = { type: "number", format: "double" };
    const email = { type: "string", format: "email" };
    const password = { type: "string", format: "password" };
    const dateTime = { type: "string", format: "date-time" };

    // Auth

    AddBody("/api/auth/Login", "post", {
        email,
        password
    }, ["email", "password"]);

    AllowAnonymous("/api/auth/Login", "post");

    // User

    AddBody("/api/users/Register", "post", {
        fullName: string,
        email,
        password
    }, ["fullName", "email", "password"]);

    AddBody("/api/users/AddUser", "post", {
        userId: { ...integer, default: 0 },
        fullName: string,
        email,
        password,
        roleId: integer
    }, ["fullName", "email", "password", "roleId"]);

    AddBody("/api/users/UpdateUser", "put", {
        userId: integer,
        fullName: string,
        email,
        roleId: integer
    }, ["userId", "fullName", "email", "roleId"]);

    AddBody("/api/users/ChangePassword", "put", {
        currentPassword: password,
        newPassword: password
    }, ["currentPassword", "newPassword"]);

    AllowAnonymous("/api/users/Register", "post");

    // Role

    AddBody("/api/roles/AddRole", "post", {
        roleId: { ...integer, default: 0 },
        roleName: string
    }, ["roleName"]);

    AddBody("/api/roles/UpdateRole", "put", {
        roleId: integer,
        roleName: string
    }, ["roleId", "roleName"]);

    // Location

    AddBody("/api/locations/AddLocation", "post", {
        locationId: { ...integer, default: 0 },
        locationName: string,
        city: string,
        address: string
    }, ["locationName", "city", "address"]);

    AddBody("/api/locations/UpdateLocation", "put", {
        locationId: integer,
        locationName: string,
        city: string,
        address: string
    }, ["locationId", "locationName", "city", "address"]);

    AllowAnonymous("/api/locations/GetAllLocations", "get");
    AllowAnonymous("/api/locations/GetLocationById/{id}", "get");

    // Category

    AddBody("/api/categories/AddCategory", "post", {
        categoryId: { ...integer, default: 0 },
        categoryName: string
    }, ["categoryName"]);

    AddBody("/api/categories/UpdateCategory", "put", {
        categoryId: integer,
        categoryName: string
    }, ["categoryId", "categoryName"]);

    AllowAnonymous("/api/categories/GetAllCategories", "get");
    AllowAnonymous("/api/categories/GetCategoryById/{id}", "get");

    // Car

    AddBody("/api/cars/AddCar", "post", {
        carId: { ...integer, default: 0 },
        categoryId: integer,
        locationId: integer,
        brand: string,
        model: string,
        plateNumber: string,
        pricePerDay: decimal,
        status: string
    }, [
        "categoryId",
        "locationId",
        "brand",
        "model",
        "plateNumber",
        "pricePerDay",
        "status"
    ]);

    AddBody("/api/cars/UpdateCar", "put", {
        carId: integer,
        categoryId: integer,
        locationId: integer,
        brand: string,
        model: string,
        plateNumber: string,
        pricePerDay: decimal,
        status: string
    }, [
        "carId",
        "categoryId",
        "locationId",
        "brand",
        "model",
        "plateNumber",
        "pricePerDay",
        "status"
    ]);

    AllowAnonymous("/api/cars/GetAllCars", "get");
    AllowAnonymous("/api/cars/GetCarById/{id}", "get");

    // CarImage

    AddBody("/api/carimages/AddCarImage", "post", {
        carImageId: { ...integer, default: 0 },
        carId: integer,
        imageUrl: string
    }, ["carId", "imageUrl"]);

    AddBody("/api/carimages/UpdateCarImage", "put", {
        carImageId: integer,
        carId: integer,
        imageUrl: string
    }, ["carImageId", "carId", "imageUrl"]);

    AllowAnonymous("/api/carimages/GetCarImageById/{id}", "get");
    AllowAnonymous("/api/carimages/GetImagesByCarId/{carId}", "get");

    // PricingSetting

    AddBody("/api/pricingsettings/UpdatePricingSettings", "put", {
        currency: string,
        serviceFee: decimal,
        oneWayFee: decimal,
        cancellationNoticeHours: integer
    }, [
        "currency",
        "serviceFee",
        "oneWayFee",
        "cancellationNoticeHours"
    ]);

    AllowAnonymous("/api/pricingsettings/GetPricingSettings", "get");

    // Reservation

    AddBody("/api/reservations/CreateReservation", "post", {
        carId: integer,
        pickupLocationId: integer,
        returnLocationId: integer,
        pickupAt: dateTime,
        returnAt: dateTime
    }, [
        "carId",
        "pickupLocationId",
        "returnLocationId",
        "pickupAt",
        "returnAt"
    ]);

    AddBody("/api/reservations/UpdateReservationStatus", "put", {
        reservationId: integer,
        status: {
            type: "string",
            enum: ["Active", "Completed", "Cancelled"]
        }
    }, ["reservationId", "status"]);

    // Swagger Groups

    const groups: Record<string, string> = {
        auth: "Auth",
        users: "Users",
        roles: "Roles",
        locations: "Locations",
        categories: "Categories",
        cars: "Cars",
        carimages: "CarImages",
        pricingsettings: "PricingSettings",
        reservations: "Reservations"
    };

    spec.tags = Object.values(groups).map(name => ({ name }));

    const methods = [
        "get",
        "post",
        "put",
        "delete",
        "patch",
        "head",
        "options",
        "trace"
    ];

    for (const path of Object.keys(spec.paths)) {

        const prefix = path.split("/")[2];

        if (!prefix) continue;

        const tag = groups[prefix] ??
            prefix.charAt(0).toUpperCase() + prefix.slice(1);

        for (const method of methods) {

            const operation = spec.paths[path][method];

            if (operation) {
                operation.tags = [tag];
            }
        }
    }

    return spec;
}