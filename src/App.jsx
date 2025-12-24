import { useState, useMemo, useCallback } from 'react';
import {
  Container,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Pagination,
  Stack,
  Chip,
  Paper,
} from '@mui/material';
import ViewWeekIcon from '@mui/icons-material/ViewWeek';
import ViewAgendaIcon from '@mui/icons-material/ViewAgenda';
import AddIcon from '@mui/icons-material/Add';

import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import ProductCardGrid from './components/ProductCardGrid';
import ProductForm from './components/ProductForm';
import initialProducts from './data/products.json';

const ITEMS_PER_PAGE = 8;

export default function App() {
  // State management
  const [products, setProducts] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [currentPage, setCurrentPage] = useState(1);
  const [openForm, setOpenForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [visitedPages, setVisitedPages] = useState(new Set([1])); // Track visited pages

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // Handle search
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page on search
    setVisitedPages(new Set([1])); // Reset visited pages on search
  }, []);

  // Handle view toggle
  const toggleViewMode = useCallback(() => {
    setViewMode((prev) => (prev === 'list' ? 'grid' : 'list'));
    setCurrentPage(1); // Reset to first page on view change
  }, []);

  // Handle pagination
  const handlePageChange = useCallback((event, page) => {
    console.log('Page changed to:', page);
    setCurrentPage(page);
    setVisitedPages((prev) => new Set([...prev, page])); // Mark page as visited
    window.scrollTo(0, 0); // Scroll to top when changing page
  }, []);

  // Handle add product
  const handleAddProduct = useCallback(() => {
    setEditingProduct(null);
    setOpenForm(true);
  }, []);

  // Handle edit product
  const handleEditProduct = useCallback((product) => {
    setEditingProduct(product);
    setOpenForm(true);
  }, []);

  // Handle delete product
  const handleDeleteProduct = useCallback((id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  }, []);

  // Handle form close
  const handleFormClose = useCallback(() => {
    setOpenForm(false);
    setEditingProduct(null);
  }, []);

  // Handle form submit
  const handleFormSubmit = useCallback((formData) => {
    if (editingProduct) {
      // Update existing product
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? { ...p, ...formData }
            : p
        )
      );
    } else {
      // Add new product
      const newProduct = {
        id: Math.max(...products.map((p) => p.id), 0) + 1,
        ...formData,
        createdAt: new Date().toISOString(),
        tags: [],
      };
      setProducts((prev) => [...prev, newProduct]);
    }

    setOpenForm(false);
    setEditingProduct(null);
  }, [editingProduct]);



  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#fafafa' }}>
      {/* Header */}
      <AppBar position="sticky" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            🛒 Product Manager
          </Typography>
          <Button
            color="inherit"
            startIcon={<AddIcon />}
            onClick={handleAddProduct}
            sx={{ mr: 2 }}
          >
            Add Product
          </Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 4, flexGrow: 1 }}>
        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} />

        {/* Controls */}
        <Paper sx={{ p: 2, mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              View Mode:
            </Typography>
            <Button
              variant={viewMode === 'list' ? 'contained' : 'outlined'}
              size="small"
              onClick={toggleViewMode}
              startIcon={viewMode === 'list' ? <ViewWeekIcon /> : <ViewAgendaIcon />}
            >
              {viewMode === 'list' ? 'List View' : 'Card View'}
            </Button>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Chip
              label={`Total: ${filteredProducts.length} products`}
              color="primary"
              variant="outlined"
            />
            {searchQuery && (
              <Chip
                label={`Search: "${searchQuery}"`}
                onDelete={() => handleSearch('')}
                color="secondary"
              />
            )}
          </Box>
        </Paper>

        {/* Products Display */}
        {paginatedProducts.length > 0 ? (
          <>
            {viewMode === 'list' ? (
              <ProductList
                products={paginatedProducts}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
              />
            ) : (
              <ProductCardGrid
                products={paginatedProducts}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
              />
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <Stack alignItems="center" sx={{ mt: 4, mb: 4 }}>
                <Box sx={{ mb: 2, textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Showing {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)} of{' '}
                    {filteredProducts.length} products | Page {currentPage} of {totalPages}
                  </Typography>
                </Box>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                  size="large"
                  showFirstButton
                  showLastButton
                  variant="outlined"
                  sx={{
                    '& .MuiPaginationItem-root': {
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.1)',
                      },
                    },
                    '& .MuiPaginationItem-page': {
                      backgroundColor: (theme) =>
                        visitedPages.has(currentPage) ? theme.palette.action.hover : 'transparent',
                      '&.Mui-selected': {
                        backgroundColor: (theme) => theme.palette.primary.main,
                        color: 'white',
                        fontWeight: 'bold',
                        boxShadow: '0 0 8px rgba(25, 118, 210, 0.4)',
                      },
                    },
                    '& .MuiButtonBase-root.MuiPaginationItem-page:not(.Mui-selected)': {
                      color: (theme) =>
                        visitedPages.has(currentPage) ? theme.palette.primary.main : theme.palette.text.secondary,
                      opacity: (theme) =>
                        visitedPages.has(currentPage) ? 1 : 0.6,
                      fontWeight: (theme) =>
                        visitedPages.has(currentPage) ? 600 : 'normal',
                    },
                  }}
                />
              </Stack>
            )}
          </>
        ) : (
          <Paper
            sx={{
              p: 4,
              textAlign: 'center',
              backgroundColor: '#fff9c4',
              border: '2px dashed #f57f17',
            }}
          >
            <Typography variant="h6" color="text.secondary">
              {searchQuery
                ? `No products found matching "${searchQuery}"`
                : 'No products available'}
            </Typography>
            {searchQuery && (
              <Button
                onClick={() => handleSearch('')}
                sx={{ mt: 2 }}
                variant="outlined"
              >
                Clear Search
              </Button>
            )}
          </Paper>
        )}
      </Container>

      {/* Product Form Dialog */}
      <ProductForm
        open={openForm}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        product={editingProduct}
      />

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          backgroundColor: '#f5f5f5',
          py: 3,
          textAlign: 'center',
          borderTop: '1px solid #e0e0e0',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          © 2025 Product Manager • React 18 + Material-UI v5
        </Typography>
      </Box>
    </Box>
  );
}
