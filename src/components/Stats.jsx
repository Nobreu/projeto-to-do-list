export default function Stats({ stats }) {
  return (
    <div className="mt-4 p-4 border rounded bg-gray-50">
      <h2 className="font-bold mb-2">Estatísticas</h2>
      <p>Total de tarefas: {stats.total}</p>
      <p>Concluídas: {stats.completed}</p>
      <p>Tempo médio gasto: {stats.avgTime}s</p>
    </div>
  );
}
