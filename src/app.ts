import express, { Request, Response } from "express"
import { authRouters } from "./modules/auth/auth.routes"
import initDB from "./config/db";
import { vehiclesRouter } from "./modules/Vehicles/vehicles.route";
import { userRouter } from "./modules/Users/user.route";
import { bookingsRouter } from "./modules/Bookings/booking.route";

const app = express()
app.use(express.json());
initDB()
app.get('/', (req: Request, res: Response) => {
    res.send(`
        <h1>🚗 Welcome to the Car Rental API!</h1>
        <p>Use <strong>/api/v1</strong> for all API endpoints.</p>
        <p>Available resources:</p>
        <ul>
            <li><strong>/api/v1/auth</strong> - Authentication routes</li>
            <li><strong>/api/v1/vehicles</strong> - Vehicle management</li>
            <li><strong>/api/v1/users</strong> - User management</li>
            <li><strong>/api/v1/bookings</strong> - Booking management</li>
        </ul>
        <p>Happy coding! 👋</p>
    `);
});

app.get('/api/v1', (req: Request, res: Response) => {
    res.send('Hello 👋')
})
app.use("/api/v1/auth", authRouters)

app.use("/api/v1/vehicles", vehiclesRouter)
app.use("/api/v1/users", userRouter)
app.use("/api/v1/bookings", bookingsRouter)



export default app