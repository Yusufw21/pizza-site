import { useEffect } from "react";

export function b2_count1({ b2_count, set_b2_count }) {
  useEffect(() => {
    if (b2_count <= 0) set_b2_count(0);
    if (b2_count >= 10) set_b2_count(10);
  }, [b2_count]);
}
