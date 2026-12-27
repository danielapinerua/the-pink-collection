import collections from './collections'
import categories from './categories'
import brands from './brands'

const navigation = [
  {
    label: 'Inicio',
    path: '/',
  },
  {
    label: 'All the Brands',
    path: '/all-the-brands',
  },
  {
    label: collections.find((item) => item.id === 'royalty').name,
    path: '/catalogo?coleccion=royalty',
  },
  {
    label: collections.find((item) => item.id === 'majesty').name,
    path: '/catalogo?coleccion=majesty',
  },
  {
    label: collections.find((item) => item.id === 'archive').name,
    path: '/catalogo?coleccion=archive',
  },
  {
    label: collections.find((item) => item.id === 'baby-dolls').name,
    path: '/catalogo?coleccion=baby-dolls',
  },
  {
    label: collections.find((item) => item.id === 'designer-pijamas').name,
    path: '/catalogo?coleccion=designer-pijamas',
  },
  {
    label: collections.find((item) => item.id === 'pilates-era').name,
    path: '/catalogo?coleccion=pilates-era',
  },
  {
    label: 'Alo Yoga',
    path: '/catalogo?marca=alo-yoga',
  },
  {
    label: 'Love Shack Fancy',
    path: '/catalogo?marca=love-shack-fancy',
  },
  {
    label: collections.find((item) => item.id === 'luxury-bags').name,
    path: '/catalogo?coleccion=luxury-bags',
  },
  {
    label: 'Dyson',
    path: '/catalogo?marca=dyson',
  },
  {
    label: collections.find((item) => item.id === 'it-girl-essentials').name,
    path: '/catalogo?coleccion=it-girl-essentials',
  },
  {
    label: 'Skims by Kim Kardashian',
    path: '/catalogo?marca=skims',
  },
  {
    label: categories.find((item) => item.id === 'skincare').name,
    path: '/catalogo?categoria=skincare',
  },
  {
    label: categories.find((item) => item.id === 'haircare').name,
    path: '/catalogo?categoria=haircare',
  },
  {
    label: categories.find((item) => item.id === 'makeup').name,
    path: '/catalogo?categoria=makeup',
  },
  {
    label: categories.find((item) => item.id === 'parfum').name,
    path: '/catalogo?categoria=parfum',
  },
  {
    label: collections.find((item) => item.id === 'fashion-books').name,
    path: '/catalogo?coleccion=fashion-books',
  },
  {
    label: collections.find((item) => item.id === 'gifts').name,
    path: '/catalogo?coleccion=gifts',
  },
  {
    label: categories.find((item) => item.id === 'jewelry-accessories').name,
    path: '/catalogo?categoria=jewelry-accessories',
  },
  {
    label: "Victoria's Secret",
    path: '/catalogo?marca=victorias-secret',
  },
  {
    label: categories.find((item) => item.id === 'bath-body').name,
    path: '/catalogo?categoria=bath-body',
  },
  {
    label: brands.find((item) => item.id === 'sol-de-janeiro').name,
    path: '/catalogo?marca=sol-de-janeiro',
  },
]

export default navigation
