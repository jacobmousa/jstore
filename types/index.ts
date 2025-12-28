export type Category = {
  id: number;
  nameEn: string;
  nameHe: string;
};

export type Product = {
  id: number;
  nameEn: string;
  nameHe: string;
  descriptionEn: string;
  descriptionHe: string;
  imageUrl: string;
  images?: { id: number; url: string }[];
  price: number;
  categoryId: number;
  category: {
    id: number;
    nameEn: string;
    nameHe: string;
  };
};
