import {
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  IconButton,
  Box,
  Stack,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function ProductCardGrid({ products, onEdit, onDelete }) {
  return (
    <Grid container spacing={2} sx={{ mt: 1 }}>
      {products.map((product) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
          <Card
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4,
              },
            }}
          >
            <CardContent sx={{ flexGrow: 1, pb: 1 }}>
              <Typography gutterBottom variant="h6" component="div" noWrap>
                {product.name}
              </Typography>

              <Typography variant="h6" color="primary" sx={{ my: 1 }}>
                ₹{product.price.toLocaleString()}
              </Typography>

              <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: 'wrap', gap: 1 }}>
                <Chip label={product.category} size="small" variant="outlined" />
                <Chip
                  label={product.isActive ? 'Active' : 'Inactive'}
                  size="small"
                  color={product.isActive ? 'success' : 'default'}
                  variant="outlined"
                />
              </Stack>

              <Typography variant="body2" color="text.secondary">
                Stock: <strong>{product.stock}</strong>
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mt: 1,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {product.description}
              </Typography>
            </CardContent>

            <CardActions sx={{ pt: 0, justifyContent: 'flex-end' }}>
              <IconButton
                size="small"
                color="primary"
                onClick={() => onEdit(product)}
              >
                <EditIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                color="error"
                onClick={() => onDelete(product.id)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
