import express from "express";
import {
  addFees,
  addFeesPayment,
  getAllFees,
  getAllPayment,
  getPaymentById,
} from "../controllers/feesPayment.controller.js";

export const feesPaymentRouter = express.Router();

feesPaymentRouter.post("/add-fees-payment", addFeesPayment);
feesPaymentRouter.get("/all-payments", getAllPayment);
feesPaymentRouter.get("/get-payment-by/:id", getPaymentById);
// =========== fees ============
feesPaymentRouter.post("/add-fees", addFees);
feesPaymentRouter.get("/all-fees", getAllFees);
