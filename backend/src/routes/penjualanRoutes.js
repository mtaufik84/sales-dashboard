// file generated
// backend/src/routes/penjualanRoutes.js
import express from 'express';
import {
  getAllData,
  getDataById,
  getFilteredData,
  getStatistics,
  getUniqueValues,
} from '../dataLoader.js';

const router = express.Router();

// GET /api/penjualan - Get all data with pagination, filtering, sorting, search
router.get('/', (req, res) => {
  try {
    const {
      page = 1,
      limit = 50,
      year,
      month,
      sku,
      marketplace,
      category,
      search,
      sortBy = 'id',
      sortOrder = 'asc',
    } = req.query;

    // Get filtered data
    const filters = { year, month, sku, marketplace, category, search };
    let data = getFilteredData(filters);

    // Sorting
    if (sortBy) {
      data.sort((a, b) => {
        const aVal = a[sortBy];
        const bVal = b[sortBy];

        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
        }

        const aStr = String(aVal).toLowerCase();
        const bStr = String(bVal).toLowerCase();
        
        if (sortOrder === 'asc') {
          return aStr.localeCompare(bStr);
        } else {
          return bStr.localeCompare(aStr);
        }
      });
    }

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedData = data.slice(startIndex, endIndex);

    res.json({
      data: paginatedData,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: data.length,
        totalPages: Math.ceil(data.length / limitNum),
      },
      filters: filters,
    });
  } catch (error) {
    console.error('Error in GET /api/penjualan:', error);
    res.status(500).json({ 
      error: 'Failed to fetch data',
      message: error.message 
    });
  }
});

// GET /api/penjualan/stats - Get statistics
router.get('/stats', (req, res) => {
  try {
    const { year, month, marketplace, category } = req.query;
    
    // Get filtered data for stats
    const filters = { year, month, marketplace, category };
    const filteredData = getFilteredData(filters);
    
    const stats = getStatistics(filteredData);

    res.json({
      ...stats,
      appliedFilters: filters,
      dataCount: filteredData.length,
    });
  } catch (error) {
    console.error('Error in GET /api/penjualan/stats:', error);
    res.status(500).json({ 
      error: 'Failed to fetch statistics',
      message: error.message 
    });
  }
});

// GET /api/penjualan/filters - Get unique values for filters
router.get('/filters', (req, res) => {
  try {
    const uniqueValues = getUniqueValues();
    res.json(uniqueValues);
  } catch (error) {
    console.error('Error in GET /api/penjualan/filters:', error);
    res.status(500).json({ 
      error: 'Failed to fetch filter options',
      message: error.message 
    });
  }
});

// GET /api/penjualan/:id - Get data by ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const data = getDataById(id);

    if (!data) {
      return res.status(404).json({ 
        error: 'Data not found',
        id: id 
      });
    }

    res.json(data);
  } catch (error) {
    console.error('Error in GET /api/penjualan/:id:', error);
    res.status(500).json({ 
      error: 'Failed to fetch data',
      message: error.message 
    });
  }
});

export default router;