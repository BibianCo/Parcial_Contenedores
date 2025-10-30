import express from 'express';

import{
    createDisk,
    getAllDisks,
    getDiskById,
    findDisksByType,
    deleteDisk,
    aggregatePrecio
} from './diskModel.js';

const router =express.Router();

router.post('/',(req,res)=>{
    try {
        const newDisk = createDisk(req.body);
        res.status(201).json(newDisk)

    } catch (err) {
        res.status(500).json({errror:err.message
        });
    }
});

router.get('/', (req,res)=> res.json(getAllDisks()));

router.get('/:id', (req, res) => {
    const disk = getDiskById(Number(req.params.id));
    if (!disk) return res.status(404).json({ error: 'Disk not found' });
    res.json(disk);
  });

router.delete('/:id', (req, res) => {
    deleteDisk(Number(req.params.id));
    res.status(204).send();
});

router.get('/search', (req, res) => {
    const min = Number(req.query.min);
    const max = Number(req.query.max);
  
    if (isNaN(min) || isNaN(max)) {
      return res.status(400).json({ error: 'Debe enviar parámetros numéricos min y max' });
    }
  
    const discos = findDisksByType(min, max);
    res.json(discos);
});

router.get('/aggregate', (req, res) => {
    try {
      const op = req.query.op || 'sum';
      const resultado = aggregatePrecio(op);
      res.json({ operation: op, result: resultado });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
});

export default router;

