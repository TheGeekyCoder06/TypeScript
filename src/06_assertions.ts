const raw = '{"id": "u1", "name": "Alice"}';
const riskyUser = JSON.parse(raw) as { id: string; name: string; email?: string; isAdmin: boolean; createdAt: string };
// The above assertion tells TypeScript to treat riskyUser as having the specified type,
// but it does not perform any runtime checks to ensure the parsed object actually has those properties.

// To safely use riskyUser, we should validate its structure at runtime
function isValidUser(obj: any): obj is { id: string; name: string; email?: string; isAdmin: boolean; createdAt: string } {
    return typeof obj.id === 'string' &&
           typeof obj.name === 'string' &&
           (obj.email === undefined || typeof obj.email === 'string') &&
           typeof obj.isAdmin === 'boolean' &&
           typeof obj.createdAt === 'string';
}

if (isValidUser(riskyUser)) {
    console.log(`User ID: ${riskyUser.id}, Name: ${riskyUser.name}`);
} else {
    console.error("Invalid user data");
}

type User22 = {id: number; name : string};

function isUser(v : unknown): v is User22 {
    return(
        typeof v === "object" &&
        v !== null &&
        "id" in v &&
        typeof (v as any).id === "number" &&
        "name" in v &&
        typeof (v as any).name === "string" 
    )
}

const maybe = JSON.parse(raw) as unknown;
if(isUser(maybe)){
    console.log(`User ID: ${maybe.id}, Name: ${maybe.name}`);
} else {
    console.error("Not a valid User22");
}

/**
 * import { z } from "zod";

// Schema + Automatic Type
const UserSchema = z.object({
    id: z.string(),
    name: z.string(),
    email: z.string().optional(),
    isAdmin: z.boolean(),
    createdAt: z.string()
});

type User = z.infer<typeof UserSchema>;

const raw = '{"id": "u1", "name": "Alice"}';
const data = JSON.parse(raw);

try {
    const user: User = UserSchema.parse(data);
    console.log("Valid user:", user.id, user.name);
} catch (err) {
    console.error("Invalid user data");
}

 */