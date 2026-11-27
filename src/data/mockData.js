export const mockStudyData = {
  subjectTitle: "Chương 1: Đại số Boole & Cổng Logic",
  treeData: {
    id: "node-1",
    title: "Cổng Logic Cơ Bản",
    shortNote: "Các phần tử xử lý tín hiệu nhị phân 0 và 1",
    summary: "Cổng logic là mạch điện tử thực hiện một hàm Boole cơ bản trên một hoặc nhiều đầu vào nhị phân để tạo ra một đầu ra duy nhất.",
    sourceRef: "Slide 03 - Mục 1.1",
    children: [
      {
        id: "node-2",
        title: "Cổng AND & OR",
        shortNote: "Phép nhân và phép cộng logic",
        summary: "Cổng AND cho ngõ ra bằng 1 khi tất cả ngõ vào bằng 1. Cổng OR cho ngõ ra bằng 1 khi có ít nhất một ngõ vào bằng 1.",
        sourceRef: "Slide 05 - Mục 1.2",
        children: [
          {
            id: "node-2-1",
            title: "Biểu thức cổng AND",
            shortNote: "$Y = A \\cdot B$",
            summary: "Hàm nhân logic: $Y = A \\cdot B$. Ngõ ra chỉ đạt mức cao (1) khi cả $A = 1$ và $B = 1$.",
            sourceRef: "Slide 06",
            children: []
          },
          {
            id: "node-2-2",
            title: "Biểu thức cổng OR",
            shortNote: "$Y = A + B$",
            summary: "Hàm cộng logic: $Y = A + B$. Ngõ ra bằng 0 duy nhất khi cả $A = 0$ và $B = 0$.",
            sourceRef: "Slide 07",
            children: []
          }
        ]
      },
      {
        id: "node-3",
        title: "Định lý De Morgan",
        shortNote: "Biến đổi phủ định của tích và tổng",
        summary: "Định lý De Morgan dùng để đơn giản hóa biểu thức logic và chuyển đổi qua lại giữa cổng NAND và NOR.",
        sourceRef: "Slide 12 - Mục 2.1",
        children: [
          {
            id: "node-3-1",
            title: "Phủ định của tích",
            shortNote: "$\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$",
            summary: "Bù của một tích bằng tổng các phần bù: $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$ (tương đương cổng NAND).",
            sourceRef: "Slide 13",
            children: []
          },
          {
            id: "node-3-2",
            title: "Phủ định của tổng",
            shortNote: "$\\overline{A + B} = \\overline{A} \\cdot \\overline{B}$",
            summary: "Bù của một tổng bằng tích các phần bù: $\\overline{A + B} = \\overline{A} \\cdot \\overline{B}$ (tương đương cổng NOR).",
            sourceRef: "Slide 14",
            children: []
          }
        ]
      }
    ]
  }
};