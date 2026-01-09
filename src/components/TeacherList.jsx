import React, { useEffect, useState } from "react";
import api from "../api/teachersApi";
import { Link } from "react-router-dom";
import { Table, Input, Button, Empty, Space, Modal } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";

const { Search } = Input;
const { confirm } = Modal;

const TeacherList = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  function refresh() {
    setLoading(true);
    const data = api.getTeachers();
    setTeachers(data);
    setLoading(false);
  }

  useEffect(() => {
    refresh();
  }, []);

  function onDelete(id) {
    confirm({
      title: "Delete this teacher?",
      icon: <ExclamationCircleOutlined />,
      onOk() {
        api.deleteTeacher(id);
        refresh();
      },
    });
  }

  const filtered = teachers.filter((t) => {
    if (!query) return true;
    return (
      (t.name || "").toLowerCase().includes(query.toLowerCase()) ||
      (t.email || "").toLowerCase().includes(query.toLowerCase())
    );
  });

  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Subject", dataIndex: "subject", key: "subject" },
    { title: "Class", dataIndex: "class", key: "class" },
    { title: "Email address", dataIndex: "email", key: "email" },
    { title: "Gender", dataIndex: "gender", key: "gender" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button type="link" danger onClick={() => onDelete(record.id)}>
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="page-actions">
        <Search
          placeholder="Search for a teacher by name or email"
          onSearch={(v) => setQuery(v)}
          enterButton
          style={{ maxWidth: 720 }}
        />
        <Link to="/teachers/add">
          <Button type="primary">Add Teachers</Button>
        </Link>
      </div>

      <div className="table">
        {!loading && filtered.length === 0 ? (
          <div style={{ padding: 80, textAlign: "center" }}>
            <Empty description={<span>No Teachers at this time</span>} />
          </div>
        ) : (
          <Table
            rowKey="id"
            dataSource={filtered}
            columns={columns}
            loading={loading}
            pagination={{ pageSize: 10 }}
          />
        )}
      </div>
    </div>
  );
};

export default TeacherList;
