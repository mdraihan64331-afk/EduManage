import { Fees, FeesPayment } from "../models/feesPayment.model.js";

export const addFeesPayment = async (req, res) => {
  try {
    const {
      student,
      className,
      academicYear,
      feesType,
      amount,
      paymentMethod,
      paymentDate,
      remark,
      totalFee,
      paidAmount,
      dueAmount,
    } = req.body;

    if (!student) {
      return res.status(400).json({
        message: "Student is required!",
      });
    }

    if (!className) {
      return res.status(400).json({
        message: "Class name is required!",
      });
    }

    if (!academicYear) {
      return res.status(400).json({
        message: "Academic year is required!",
      });
    }

    if (!feesType) {
      return res.status(400).json({
        message: "Fees type is required!",
      });
    }

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Valid amount is required!",
      });
    }

    if (!paymentMethod) {
      return res.status(400).json({
        message: "Payment method is required!",
      });
    }

    const newPayment = await FeesPayment.create({
      student,
      className,
      academicYear,
      feesType,
      amount: Number(amount),
      paymentMethod,
      paymentDate,
      remark,
      totalFee,
      paidAmount,
      dueAmount,
    });

    return res.status(201).json(newPayment);
  } catch (error) {
    console.log("Payment Create Error:", error);

    return res.status(500).json({
      message: "Payment creation failed!",
      error: error.message,
    });
  }
};

export const getAllPayment = async (req, res) => {
  try {
    const payments = await FeesPayment.find()
      .populate("student")
      .sort({ createdAt: -1 });

    return res.status(200).json(payments);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getPaymentById = async (req, res) => {
  try {
    const { id } = req.params;

    const payment = await FeesPayment.find(id);

    if (!payment) {
      return res.status(400).json({ message: "Payment not found!" });
    }

    return res.status(200).json(payment);
  } catch (error) {
    console.log("payment error: ", error);

    return res.status(500).json({ message: error.message });
  }
};

// ====================== add fees ==================

export const addFees = async (req, res) => {
  try {
    const { student, className, academicYear, fees, date } = req.body;

    if (!student) {
      return res.status(400).json({ message: "Student are required!" });
    }

    if (!className) {
      return res.status(400).json({ message: "Class Name are required!" });
    }

    if (!academicYear) {
      return res.status(400).json({ message: "Academic year are required!" });
    }

    if (!fees || Number(fees) <= 0) {
      return res
        .status(400)
        .json({ message: "Fees are required and add to the valid fees!" });
    }

    // Check existing fees
    const existingFees = await Fees.findOne({
      student,
      className,
      academicYear,
    });

    if (existingFees) {
      return res.status(400).json({
        message: "Fees already added for this academic year!",
      });
    }

    const createFees = await Fees.create({
      student,
      className,
      academicYear,
      fees,
      date,
    });

    return res.status(201).json(createFees);
  } catch (error) {
    console.log("Fees Create Error:", error);

    return res.status(500).json({
      message: "Fees creation failed!",
      error: error.message,
    });
  }
};

export const getAllFees = async (req, res) => {
  try {
    const fees = await Fees.find().populate("student").sort({ createdAt: -1 });

    return res.status(200).json(fees);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
