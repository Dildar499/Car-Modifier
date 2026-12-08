import { GalleryItem } from '../models/GalleryItem.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/ApiResponse.js';

function toPublicGalleryItem(doc) {
  const g = doc.toObject ? doc.toObject() : doc;
  return {
    id: g._id,
    _id: g._id,
    title: g.title,
    description: g.description,
    carModel: g.carModel,
    category: g.category,
    image: g.image || g.afterImage || g.beforeImage,
    imageAlt: g.imageAlt,
    beforeImage: g.beforeImage,
    beforeAlt: g.beforeAlt,
    afterImage: g.afterImage,
    afterAlt: g.afterAlt,
    isFeatured: g.isFeatured,
    createdAt: g.createdAt,
  };
}

export const getGalleryItems = asyncHandler(async (req, res) => {
  const { category, carModel } = req.query;
  const filter = {};
  if (category && category !== 'all') filter.category = category;
  if (carModel) filter.carModel = { $regex: String(carModel).trim(), $options: 'i' };
  const items = await GalleryItem.find(filter).sort({ createdAt: -1 });
  return ok(res, { message: 'Gallery items fetched', data: { items: items.map(toPublicGalleryItem) } });
});

export const getGalleryItemById = asyncHandler(async (req, res) => {
  const item = await GalleryItem.findById(req.params.id);
  if (!item) throw new ApiError(404, 'Gallery item not found');
  return ok(res, { message: 'Gallery item fetched', data: { item: toPublicGalleryItem(item) } });
});

export const createGalleryItem = asyncHandler(async (req, res) => {
  const item = await GalleryItem.create(req.body);
  return ok(res, { statusCode: 201, message: 'Gallery item created', data: { item: toPublicGalleryItem(item) } });
});

export const updateGalleryItem = asyncHandler(async (req, res) => {
  const item = await GalleryItem.findById(req.params.id);
  if (!item) throw new ApiError(404, 'Gallery item not found');
  Object.assign(item, req.body);
  await item.save();
  return ok(res, { message: 'Gallery item updated', data: { item: toPublicGalleryItem(item) } });
});

export const deleteGalleryItem = asyncHandler(async (req, res) => {
  const item = await GalleryItem.findById(req.params.id);
  if (!item) throw new ApiError(404, 'Gallery item not found');
  await item.deleteOne();
  return ok(res, { message: 'Gallery item deleted', data: null });
});
