import { useState, useMemo } from 'react';
import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import katex from 'katex';
import 'katex/dist/katex.min.css';

// Component hiển thị chữ kết hợp công thức toán bọc trong dấu $...$
function MathText({ text }) {
  if (!text) return null;
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <span>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$')) {
          const html = katex.renderToString(part.slice(1, -1), { throwOnError: false });
          return <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <span key={idx}>{part}</span>;
      })}
    </span>
  );
}

// Chuyển dữ liệu cây JSON thành danh sách nodes và edges cho React Flow
function buildFlowElements(rootNode, activeRecall, revealedIds, selectedId) {
  const nodes = [];
  const edges = [];
  let leafIndex = 0;

  function traverse(node, depth = 0, parentId = null) {
    const isLeaf = !node.children || node.children.length === 0;
    let y = 0;

    if (isLeaf) {
      y = leafIndex * 125;
      leafIndex++;
    } else {
      const childYs = node.children.map((c) => traverse(c, depth + 1, node.id));
      y = (childYs[0] + childYs[childYs.length - 1]) / 2;
    }

    const isBlurred = activeRecall && isLeaf && !revealedIds.includes(node.id);

    nodes.push({
      id: node.id,
      position: { x: depth * 280, y },
      sourcePosition: 'right',
      targetPosition: 'left',
      data: {
        label: (
          <div className={`tree-node ${selectedId === node.id ? 'active' : ''}`}>
            <div className="tree-node-title">{node.title}</div>
            <div className={`tree-node-note ${isBlurred ? 'blurred' : ''}`}>
              {isBlurred ? 'Bấm để lật mở' : <MathText text={node.shortNote} />}
            </div>
          </div>
        ),
      },
    });

    if (parentId) {
      edges.push({
        id: `${parentId}-${node.id}`,
        source: parentId,
        target: node.id,
        animated: selectedId === node.id,
      });
    }
    return y;
  }

  traverse(rootNode);
  return { nodes, edges };
}

// Trải phẳng cây thành danh sách theo thứ tự để hiển thị cột tóm tắt bên phải
function flattenTree(node, depth = 0, result = []) {
  const isLeaf = !node.children || node.children.length === 0;
  result.push({ ...node, depth, isLeaf });
  if (node.children) {
    node.children.forEach((child) => flattenTree(child, depth + 1, result));
  }
  return result;
}

export default function StudyWorkspace({ data }) {
  const [selectedId, setSelectedId] = useState(data.treeData.id);
  const [activeRecall, setActiveRecall] = useState(false);
  const [revealedIds, setRevealedIds] = useState([]);

  const { nodes, edges } = useMemo(
    () => buildFlowElements(data.treeData, activeRecall, revealedIds, selectedId),
    [data.treeData, activeRecall, revealedIds, selectedId]
  );

  const summaryList = useMemo(() => flattenTree(data.treeData), [data.treeData]);

  // Xử lý khi bấm vào một nhánh trên cây hoặc một thẻ tóm tắt
  const handleSelectNode = (nodeId) => {
    setSelectedId(nodeId);
    if (activeRecall && !revealedIds.includes(nodeId)) {
      setRevealedIds((prev) => [...prev, nodeId]);
    }
    const el = document.getElementById(`summary-${nodeId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const toggleActiveRecall = () => {
    setActiveRecall((prev) => !prev);
    setRevealedIds([]); // Reset các ô đã lật khi bật/tắt chế độ
  };

  return (
    <div className="workspace-wrapper">
      {/* Thanh công cụ phía trên */}
      <header className="top-bar">
        <h2>{data.subjectTitle}</h2>
        <button
          className={`recall-btn ${activeRecall ? 'on' : ''}`}
          onClick={toggleActiveRecall}
        >
          {activeRecall ? '👁️ Đang bật Active Recall (Che nút lá)' : '🧠 Bật chế độ tự kiểm tra'}
        </button>
      </header>

      {/* Khung chia 2 cột */}
      <div className="split-container">
        {/* Cột trái: Sơ đồ cây */}
        <div className="tree-pane">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodeClick={(_, node) => handleSelectNode(node.id)}
            fitView
          >
            <Background />
            <Controls />
          </ReactFlow>
        </div>

        {/* Cột phải: Bản tóm tắt chi tiết */}
        <div className="summary-pane">
          <h3>Bản tóm tắt chi tiết</h3>
          {summaryList.map((item) => {
            const isBlurred = activeRecall && item.isLeaf && !revealedIds.includes(item.id);
            return (
              <div
                key={item.id}
                id={`summary-${item.id}`}
                onClick={() => handleSelectNode(item.id)}
                className={`summary-card ${selectedId === item.id ? 'highlight' : ''}`}
                style={{ marginLeft: `${item.depth * 16}px` }}
              >
                <div className="summary-header">
                  <strong>{item.title}</strong>
                  <span className="source-badge">{item.sourceRef}</span>
                </div>
                <p className={`summary-text ${isBlurred ? 'blurred' : ''}`}>
                  <MathText text={item.summary} />
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}