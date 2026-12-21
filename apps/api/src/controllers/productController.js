import productModel from "../models/productModel.js";
import categoryModel from "../models/categoryModel.js";
import { saveImage, deleteImage } from "../utils/storage.js";

// Add Product
export const createProductController = async (req, res) => {
  try {
    const { name, description, price, category, quantity } = req.body;

    if (!name || !description || !price || !category || !quantity) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    if (!req.file) {
      return res.status(400).send({
        success: false,
        message: "Product image is required",
      });
    }

    const categoryExists = await categoryModel.findById(category);
    if (!categoryExists) {
      return res.status(404).send({
        success: false,
        message: "Category not found",
      });
    }

    const image = await saveImage(req.file);

    const product = await productModel.create({
      name,
      description,
      price,
      category,
      quantity,
      image,
    });

    res.status(201).send({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error adding product",
    });
  }
};

// Get All Products
export const getAllProductsController = async (req, res) => {
  try {
    const products = await productModel.find({}).populate("category");

    res.status(200).send({
      success: true,
      message: "All products fetched successfully",
      products,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error fetching products",
    });
  }
};

// Delete Product
export const deleteProductController = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    await deleteImage(product.image);

    res.status(200).send({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error deleting product",
    });
  }
};

// Update Product controller
export const updateProductController = async (req, res) => {
  try {
    const { name, description, price, category, quantity } = req.body;

    const existing = await productModel.findById(req.params.id);
    if (!existing) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    if (!name || !description || !price || !category || !quantity) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    const categoryExists = await categoryModel.findById(category);
    if (!categoryExists) {
      return res.status(404).send({
        success: false,
        message: "Category not found",
      });
    }

    const newImage = req.file ? await saveImage(req.file) : "";

    const product = await productModel.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        price,
        category,
        quantity,
        ...(newImage && { image: newImage }),
      },
      { new: true, runValidators: true }
    );

    if (newImage) {
      await deleteImage(existing.image);
    }

    res.status(200).send({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      success: false,
      message: "Error updating product",
    });
  }
};
