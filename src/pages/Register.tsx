import { Button, Card, Form, Input, Alert, Select } from 'antd';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { API_URL } from '../config';

type RegisterValues = {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    role: 'trainer' | 'learner';
};


function Register() {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleRegister(values: RegisterValues) {
    try {
        setLoading(true);
        setError('');

        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify(values),
        });

        const result = await response.json();

        if (!response.ok || !result.token) {
            setError(result.errors?.email?.[0] || result.message || 'Registration failed');
            return;
        }

        sessionStorage.setItem('token', result.token);
        sessionStorage.setItem('role', result.user.role);

        navigate('/dashboard');

            } catch {
                setError('Unable to connect to the server');
            } finally {
                setLoading(false);
            }
        }
    return (
        <Card title="Register" style={{ width: 400, margin: '100px auto' }}>
            <Form layout="vertical" onFinish={handleRegister}>
                
                <Form.Item
                    label="Name"
                    name="name"
                    rules={[{ required: true }
                    ]}
                >
                        <Input placeholder="Enter your name" />
                </Form.Item>

                <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                        { required: true },
                        { type: 'email' }
                    ]}
                >
                    <Input placeholder="Enter your email" />
                </Form.Item>


                <Form.Item
                    label="Role"
                    name="role"
                    rules={[{ required: true, message: 'Please select a role' }]}
                >
                    <Select
                        placeholder="Select your role"
                        options={[
                            { value: 'learner', label: 'Learner' },
                            { value: 'trainer', label: 'Trainer' }
                        ]}
                    />
                </Form.Item>

                <Form.Item
                    label="Password"
                    name="password"
                    rules={[{ required: true }]}
                >
                    <Input.Password placeholder="Enter your password" />
                </Form.Item>

                <Form.Item
                    label="Confirm Password"
                    name="password_confirmation"
                    rules={[{ required: true }]}
                >
                    <Input.Password placeholder="Confirm your password" />
                </Form.Item>

                {error && <Alert message={error} type="error" />}

                <Button type="primary" htmlType="submit" loading={loading} block>
                    Register
                </Button>

                <p>
                     Already have an account? <Link to="/login">Login</Link>
                </p>

            </Form>
        </Card>
    );
}

export default Register;