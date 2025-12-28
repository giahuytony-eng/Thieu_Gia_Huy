function Stats({ todos }) {
  const completed = todos.filter((t) => t.completed).length;
  const total = todos.length;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Thống kê công việc</h3>
      <p>Tổng số công việc: {total}</p>
      <p>Đã hoàn thành: {completed}</p>
    </div>
  );
}

export default Stats;
