import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { employeesData } from "../../db/employee";
import type { Employee } from "../../types/typeEmployee";

export default function Read() {
  const { id } = useParams();
  const numericId = Number(id);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = employeesData.find((e) => e.id === numericId) ?? null;
    setEmployee(found);
    setLoading(false);
    console.log(found);
  }, [numericId]);

  return (
    <div>
      {loading && <div> Loading...</div>}
      {employee ? JSON.stringify(employee) : "No employee found"}
    </div>
  );
}
