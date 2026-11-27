export const mockStudyData = {
  id: "lesson-default",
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
  },
  quiz: [
    {
      question: "Ngõ ra của cổng AND chỉ bằng 1 khi nào?",
      options: [
        "Khi có ít nhất một ngõ vào bằng 1",
        "Khi tất cả các ngõ vào đều bằng 1",
        "Khi tất cả các ngõ vào đều bằng 0",
        "Khi hai ngõ vào trái dấu nhau"
      ],
      correctIndex: 1,
      explanation: "Cổng AND thực hiện phép nhân logic Y = A.B nên chỉ bằng 1 khi mọi ngõ vào đều bằng 1."
    },
    {
      question: "Theo định lý De Morgan, phủ định của một tích hai biến logic bằng gì?",
      options: [
        "Tích các phần bù",
        "Hiệu các phần bù",
        "Tổng các phần bù",
        "Bằng 0 trong mọi trường hợp"
      ],
      correctIndex: 2,
      explanation: "Định lý De Morgan thứ nhất: bù của tích bằng tổng các phần bù."
    },
    {
      question: "Cổng OR cho ngõ ra bằng 0 trong trường hợp duy nhất nào?",
      options: [
        "Tất cả ngõ vào đều bằng 0",
        "Có một ngõ vào bằng 1",
        "Tất cả ngõ vào đều bằng 1",
        "Không có trường hợp nào"
      ],
      correctIndex: 0,
      explanation: "Phép cộng logic Y = A + B chỉ bằng 0 khi cả A = 0 và B = 0."
    }
  ]
};