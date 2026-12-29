import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const OwnerDashboard = () => {
    const [kitchens, setKitchens] = useState([]);
    const [selectedKitchen, setSelectedKitchen] = useState(null);
    const [cuisines, setCuisines] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    
    // Modal states
    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [currentCuisine, setCurrentCuisine] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        is_available: true
    });

    const navigate = useNavigate();

    useEffect(() => {
        fetchOwnerKitchens();
    }, []);

    const fetchOwnerKitchens = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:5000/api/kitchens/owner', {
                headers: { 'x-auth-token': token }
            });
            setKitchens(response.data);
            if (response.data.length > 0) {
                setSelectedKitchen(response.data[0]);
                fetchCuisines(response.data[0].id);
            }
        } catch (err) {
            setError('Failed to load kitchens');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchCuisines = async (kitchenId) => {
        try {
            const response = await axios.get(`http://localhost:5000/api/kitchens/${kitchenId}/cuisines`);
            setCuisines(response.data.cuisines);
            setCategories(response.data.categories);
        } catch (err) {
            console.error('Error fetching cuisines:', err);
        }
    };

    const handleKitchenChange = (kitchenId) => {
        const kitchen = kitchens.find(k => k.id === parseInt(kitchenId));
        setSelectedKitchen(kitchen);
        fetchCuisines(kitchenId);
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleCheckboxChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.checked
        });
    };

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
            price: '',
            category: '',
            is_available: true
        });
        setCurrentCuisine(null);
        setError('');
        setSuccess('');
    };

    const handleAddClick = () => {
        setModalMode('add');
        resetForm();
        setShowModal(true);
    };

    const handleEditClick = (cuisine) => {
        setModalMode('edit');
        setCurrentCuisine(cuisine);
        setFormData({
            name: cuisine.name,
            description: cuisine.description || '',
            price: cuisine.price,
            category: cuisine.category || '',
            is_available: cuisine.is_available
        });
        setShowModal(true);
    };

    const handleDeleteClick = async (cuisineId) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                const token = localStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/cuisines/${cuisineId}`, {
                    headers: { 'x-auth-token': token }
                });
                
                setSuccess('Item deleted successfully');
                fetchCuisines(selectedKitchen.id);
                
                setTimeout(() => setSuccess(''), 3000);
            } catch (err) {
                setError('Failed to delete item');
                console.error(err);
            }
        }
    };

    const handleToggleAvailability = async (cuisineId, currentStatus) => {
        try {
            const token = localStorage.getItem('token');
            await axios.patch(
                `http://localhost:5000/api/cuisines/${cuisineId}/availability`,
                { is_available: !currentStatus },
                { headers: { 'x-auth-token': token } }
            );
            
            fetchCuisines(selectedKitchen.id);
        } catch (err) {
            setError('Failed to update availability');
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            
            if (modalMode === 'add') {
                const response = await axios.post(
                    `http://localhost:5000/api/kitchens/${selectedKitchen.id}/cuisines`,
                    formData,
                    { headers: { 'x-auth-token': token } }
                );
                
                setSuccess('Item added successfully');
            } else {
                await axios.put(
                    `http://localhost:5000/api/cuisines/${currentCuisine.id}`,
                    formData,
                    { headers: { 'x-auth-token': token } }
                );
                
                setSuccess('Item updated successfully');
            }

            fetchCuisines(selectedKitchen.id);
            
            setTimeout(() => {
                setShowModal(false);
                resetForm();
                setSuccess('');
            }, 1000);
            
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save item');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Container className="my-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </Container>
        );
    }

    if (kitchens.length === 0) {
        return (
            <Container className="my-5">
                <Card className="text-center p-5 shadow">
                    <i className="fas fa-store fa-5x text-muted mb-4"></i>
                    <h3>No Kitchens Found</h3>
                    <p className="lead mb-4">You haven't created any kitchens yet.</p>
                    <Button variant="success" size="lg" onClick={() => navigate('/create-kitchen')}>
                        <i className="fas fa-plus-circle me-2"></i>
                        Create Your First Kitchen
                    </Button>
                </Card>
            </Container>
        );
    }

    return (
        <Container className="my-4">
            <h1 className="mb-4">
                <i className="fas fa-tachometer-alt me-3 text-primary"></i>
                Kitchen Owner Dashboard
            </h1>
            
            {/* Kitchen Selector */}
            <Row className="mb-4">
                <Col md={6}>
                    <Form.Group>
                        <Form.Label>Select Kitchen</Form.Label>
                        <Form.Select 
                            value={selectedKitchen?.id || ''}
                            onChange={(e) => handleKitchenChange(e.target.value)}
                        >
                            {kitchens.map(kitchen => (
                                <option key={kitchen.id} value={kitchen.id}>
                                    {kitchen.name}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>
                <Col md={6} className="text-end">
                    <Button variant="success" onClick={handleAddClick}>
                        <i className="fas fa-plus me-2"></i>
                        Add New Item
                    </Button>
                </Col>
            </Row>

            {/* Alerts */}
            {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
            {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}

            {/* Cuisines by Category */}
            {categories.map(category => {
                const categoryCuisines = cuisines.filter(c => c.category === category);
                if (categoryCuisines.length === 0) return null;

                return (
                    <Card key={category} className="mb-4 shadow">
                        <Card.Header className="bg-primary text-white">
                            <h4 className="mb-0">
                                <i className="fas fa-utensils me-2"></i>
                                {category || 'Uncategorized'}
                            </h4>
                        </Card.Header>
                        <Card.Body>
                            <Table responsive striped hover>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Description</th>
                                        <th>Price (₹)</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categoryCuisines.map(cuisine => (
                                        <tr key={cuisine.id}>
                                            <td>{cuisine.name}</td>
                                            <td>{cuisine.description}</td>
                                            <td>₹{cuisine.price}</td>
                                            <td>
                                                <Badge bg={cuisine.is_available ? 'success' : 'secondary'}>
                                                    {cuisine.is_available ? 'Available' : 'Unavailable'}
                                                </Badge>
                                            </td>
                                            <td>
                                                <Button
                                                    variant="outline-primary"
                                                    size="sm"
                                                    className="me-2"
                                                    onClick={() => handleEditClick(cuisine)}
                                                >
                                                    <i className="fas fa-edit"></i>
                                                </Button>
                                                <Button
                                                    variant="outline-warning"
                                                    size="sm"
                                                    className="me-2"
                                                    onClick={() => handleToggleAvailability(cuisine.id, cuisine.is_available)}
                                                >
                                                    <i className="fas fa-eye-slash"></i>
                                                </Button>
                                                <Button
                                                    variant="outline-danger"
                                                    size="sm"
                                                    onClick={() => handleDeleteClick(cuisine.id)}
                                                >
                                                    <i className="fas fa-trash"></i>
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                );
            })}

            {/* Add/Edit Item Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
                <Modal.Header closeButton className="bg-primary text-white">
                    <Modal.Title>
                        {modalMode === 'add' ? (
                            <><i className="fas fa-plus-circle me-2"></i>Add New Menu Item</>
                        ) : (
                            <><i className="fas fa-edit me-2"></i>Edit Menu Item</>
                        )}
                    </Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Item Name *</Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                                placeholder="e.g., Butter Chicken, Pizza, Biryani"
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                placeholder="Describe the item, ingredients, etc."
                            />
                        </Form.Group>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Price (₹) *</Form.Label>
                                    <Form.Control
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="0.00"
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Category</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        placeholder="e.g., Appetizers, Main Course, Desserts"
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-3">
                            <Form.Check
                                type="checkbox"
                                name="is_available"
                                label="Available for order"
                                checked={formData.is_available}
                                onChange={handleCheckboxChange}
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowModal(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" disabled={loading}>
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Saving...
                                </>
                            ) : (
                                modalMode === 'add' ? 'Add Item' : 'Update Item'
                            )}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
};

export default OwnerDashboard;