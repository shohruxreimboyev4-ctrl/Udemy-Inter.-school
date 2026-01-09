import React from "react";
import { Form, Input, Select, Button, Row, Col } from "antd";
import api from "../api/teachersApi";
import { useNavigate } from "react-router-dom";

const { TextArea } = Input;

const TeacherForm = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = (values) => {
    api.addTeacher(values);
    navigate("/teachers");
  };

  return (
    <div className="form-page">
      <h2>Add teacher</h2>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="teacher-form"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: "Please enter full name" }]}
            >
              <Input placeholder="Full Name" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="class" label="Class">
              <Input placeholder="Class" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="email" label="Email address">
              <Input placeholder="Email address" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="gender" label="Gender">
              <Select placeholder="Gender">
                <Select.Option value="Male">Male</Select.Option>
                <Select.Option value="Female">Female</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="subject" label="Subject">
              <Select placeholder="Subject">
                <Select.Option value="Chemistry">Chemistry</Select.Option>
                <Select.Option value="Maths">Maths</Select.Option>
                <Select.Option value="English">English</Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="age" label="Age">
              <Input placeholder="Age" />
            </Form.Item>
          </Col>
        </Row>

        <Row>
          <Col span={12}>
            <Form.Item name="about" label="About">
              <TextArea rows={6} placeholder="About" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Save
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default TeacherForm;
