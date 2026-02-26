import express from "express";

import { Auth } from "../middleware/auth.js";

import {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  updateProductImage,
  deleteProduct,
} from "../controller/Product.js";

import uploadFiles from "../middleware/multer.js";

const router = express.Router();

router.post("/product/new", Auth, uploadFiles, createProduct);
router.get("/products/all", getAllProducts);
router.get("/product/single/:id", getSingleProduct);
router.post("/product/update/:id", Auth, updateProduct);
router.post("/product/updateimage/:id", Auth, uploadFiles, updateProductImage);
router.delete("/product/delete/:id", Auth, deleteProduct);

export default router;
