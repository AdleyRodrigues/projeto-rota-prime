import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, Rating, TextField, Box } from '@mui/material';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';

interface DeliveryReviewModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (rating: number, comment: string) => void;
}

export const DeliveryReviewModal: React.FC<DeliveryReviewModalProps> = ({ open, onClose, onSubmit }) => {
  const [rating, setRating] = useState<number | null>(0);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    onSubmit(rating || 0, comment);
    setRating(0);
    setComment('');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 'bold' }}>
        Entrega Concluída!
      </DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center' }}>
          Avalie sua experiência
        </Typography>
        
        <Rating 
          size="large" 
          value={rating} 
          onChange={(_, newValue) => setRating(newValue)} 
        />
        
        <TextField
          label="Comentário (Opcional)"
          multiline
          rows={3}
          fullWidth
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 0, justifyContent: 'center' }}>
        <Box sx={{ width: '100%' }}>
          <PrimaryButton 
            profile="customer" 
            onClick={handleSubmit}
            disabled={!rating}
          >
            Enviar avaliação
          </PrimaryButton>
        </Box>
      </DialogActions>
    </Dialog>
  );
};
