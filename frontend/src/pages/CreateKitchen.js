import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateKitchen = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        cuisine_type: '',
        address: '',
        phone: '',
        opening_time: '09:00',
        closing_time: '22:00'
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(
                'http://localhost:5000/api/kitchens',
                formData,
                { headers: { 'x-auth-token': token } }
            );

            setSuccess('Kitchen created successfully! 🎉');
            
            setTimeout(() => {
                navigate('/owner-dashboard');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create kitchen');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={8}>
                    <Card className="shadow">
                        <Card.Body>
                            <h2 className="text-center mb-4">
                                <i className="fas fa-store me-3 text-success"></i>
                                Register Your Kitchen
                            </h2>
                            
                            {error && <Alert variant="danger">{error}</Alert>}
                            {success && <Alert variant="success">{success}</Alert>}
                            
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Kitchen Name *</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., Spice Delight, Pizza Paradise"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Describe your kitchen, specialities, etc."
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Cuisine Type</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="cuisine_type"
                                        value={formData.cuisine_type}
                                        onChange={handleChange}
                                        placeholder="e.g., Indian, Italian, Chinese"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Address *</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter complete kitchen address"
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Phone Number *</Form.Label>
                                    <Form.Control
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., 9876543210"
                                    />
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Opening Time</Form.Label>
                                            <Form.Control
                                                type="time"
                                                name="opening_time"
                                                value={formData.opening_time}
                                                onChange={handleChange}
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Closing Time</Form.Label>
                                            <Form.Control
                                                type="time"
                                                name="closing_time"
                                                value={formData.closing_time}
                                                onChange={handleChange}
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Button 
                                    type="submit" 
                                    variant="success" 
                                    className="w-100 py-3"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                            Creating Kitchen...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-check-circle me-2"></i>
                                            Create Kitchen
                                        </>
                                    )}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default CreateKitchen;