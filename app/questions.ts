export type QuizQuestion = {
  id: number;
  section: 'Hệ điều hành' | 'Microsoft Word' | 'LaTeX';
  prompt: string;
  options: { label: string; text: string }[];
  answer: string;
  explanation: string;
};

export const questions: QuizQuestion[] = [
  {
    "id": 1,
    "section": "Hệ điều hành",
    "prompt": "Hệ điều hành trong máy tính có vai trò chính nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Soạn thảo văn bản và tạo bài trình chiếu."
      },
      {
        "label": "B",
        "text": "Quản lý và điều phối hoạt động của phần cứng, phần mềm trong máy tính."
      },
      {
        "label": "C",
        "text": "Thiết kế hình ảnh và chỉnh sửa video."
      },
      {
        "label": "D",
        "text": "Cung cấp kết nối Internet cho mọi thiết bị."
      }
    ],
    "answer": "B",
    "explanation": "Hệ điều hành là phần mềm hệ thống có vai trò quản lý tài nguyên của máy tính, điều phối hoạt động giữa phần cứng và phần mềm, đồng thời cung cấp môi trường để các chương trình ứng dụng hoạt động. Đây là câu hỏi ở mức độ nhớ vì yêu cầu nhận biết đúng vai trò cơ bản của hệ điều hành."
  },
  {
    "id": 2,
    "section": "Hệ điều hành",
    "prompt": "Chức năng nào sau đây thuộc vai trò của hệ điều hành?",
    "options": [
      {
        "label": "A",
        "text": "Tạo và chỉnh sửa video chuyên nghiệp."
      },
      {
        "label": "B",
        "text": "Thiết kế sơ đồ tư duy và bài trình chiếu."
      },
      {
        "label": "C",
        "text": "Quản lý các thiết bị phần cứng và tổ chức hoạt động của hệ thống."
      },
      {
        "label": "D",
        "text": "Biên soạn nội dung cho trang web."
      }
    ],
    "answer": "C",
    "explanation": "Hệ điều hành có vai trò quản lý tài nguyên phần cứng và điều phối hoạt động chung của hệ thống máy tính. Đây là nội dung nhận biết cơ bản nên thuộc mức độ nhớ ."
  },
  {
    "id": 3,
    "section": "Hệ điều hành",
    "prompt": "Một trong những vai trò cơ bản của hệ điều hành là gì?",
    "options": [
      {
        "label": "A",
        "text": "Cung cấp môi trường để người dùng và phần mềm ứng dụng làm việc với máy tính."
      },
      {
        "label": "B",
        "text": "Thay thế hoàn toàn các phần mềm ứng dụng."
      },
      {
        "label": "C",
        "text": "Tự động tạo nội dung học tập cho người dùng."
      },
      {
        "label": "D",
        "text": "Dùng để lắp ráp các linh kiện bên trong máy tính."
      }
    ],
    "answer": "A",
    "explanation": "Hệ điều hành tạo môi trường giao tiếp giữa người dùng, phần mềm ứng dụng và phần cứng máy tính. Đây là kiến thức nhận biết trực tiếp về vai trò của hệ điều hành."
  },
  {
    "id": 4,
    "section": "Hệ điều hành",
    "prompt": "Hệ điều hành giúp thực hiện nhiệm vụ nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Tăng tốc độ đường truyền Internet quốc tế."
      },
      {
        "label": "B",
        "text": "Quản lý việc thực hiện các chương trình trên máy tính."
      },
      {
        "label": "C",
        "text": "Soạn giáo án và chấm điểm học sinh."
      },
      {
        "label": "D",
        "text": "Thiết kế mô hình 3D trong kỹ thuật."
      }
    ],
    "answer": "B",
    "explanation": "Một vai trò quan trọng của hệ điều hành là quản lý và điều phối việc thực hiện các chương trình, bảo đảm hệ thống hoạt động ổn định. Câu hỏi này yêu cầu nhớ lại chức năng cơ bản của hệ điều hành."
  },
  {
    "id": 5,
    "section": "Hệ điều hành",
    "prompt": "Vai trò nào dưới đây đúng với hệ điều hành?",
    "options": [
      {
        "label": "A",
        "text": "Là phần mềm dùng riêng để vẽ hình và chỉnh ảnh."
      },
      {
        "label": "B",
        "text": "Là công cụ tạo ra các trang tính điện tử."
      },
      {
        "label": "C",
        "text": "Quản lý tệp, thư mục và hỗ trợ người dùng khai thác tài nguyên máy tính."
      },
      {
        "label": "D",
        "text": "Là thiết bị dùng để lưu trữ dữ liệu lâu dài."
      }
    ],
    "answer": "C",
    "explanation": "Hệ điều hành có vai trò quản lý tệp, thư mục và hỗ trợ người dùng sử dụng tài nguyên hệ thống một cách hiệu quả. Đây là kiến thức cơ bản ở mức độ nhớ ."
  },
  {
    "id": 6,
    "section": "Hệ điều hành",
    "prompt": "Phát biểu nào sau đây nói đúng về vai trò của hệ điều hành?",
    "options": [
      {
        "label": "A",
        "text": "Hệ điều hành chỉ dùng để kết nối máy in với máy tính."
      },
      {
        "label": "B",
        "text": "Hệ điều hành là phần mềm chuyên tạo bài thuyết trình."
      },
      {
        "label": "C",
        "text": "Hệ điều hành chỉ có chức năng lưu trữ dữ liệu."
      },
      {
        "label": "D",
        "text": "Hệ điều hành là phần mềm hệ thống điều khiển và phối hợp hoạt động của máy tính."
      }
    ],
    "answer": "D",
    "explanation": "Hệ điều hành là phần mềm hệ thống, có vai trò điều khiển và phối hợp hoạt động giữa các thành phần trong máy tính. Câu hỏi thuộc mức độ nhớ vì chỉ yêu cầu nhận ra phát biểu đúng."
  },
  {
    "id": 7,
    "section": "Hệ điều hành",
    "prompt": "Hệ điều hành có vai trò nào sau đây trong máy tính?",
    "options": [
      {
        "label": "A",
        "text": "Tạo bản vẽ kỹ thuật và mô phỏng 3D."
      },
      {
        "label": "B",
        "text": "Quản lý tài nguyên và điều khiển hoạt động chung của hệ thống."
      },
      {
        "label": "C",
        "text": "Thiết kế trò chơi điện tử."
      },
      {
        "label": "D",
        "text": "Biên tập và dựng phim."
      }
    ],
    "answer": "B",
    "explanation": "Hệ điều hành có vai trò quản lý tài nguyên của máy tính như bộ nhớ, thiết bị và chương trình, đồng thời điều khiển hoạt động chung của toàn hệ thống. Đây là kiến thức nhận biết ở mức độ nhớ ."
  },
  {
    "id": 8,
    "section": "Hệ điều hành",
    "prompt": "Một vai trò quan trọng của hệ điều hành là gì?",
    "options": [
      {
        "label": "A",
        "text": "Soạn thảo hợp đồng và văn bản hành chính."
      },
      {
        "label": "B",
        "text": "Tạo bài thuyết trình phục vụ học tập."
      },
      {
        "label": "C",
        "text": "Cài đặt cấu trúc mạng Internet toàn cầu."
      },
      {
        "label": "D",
        "text": "Làm trung gian giao tiếp giữa người dùng và phần cứng máy tính."
      }
    ],
    "answer": "D",
    "explanation": "Hệ điều hành đóng vai trò trung gian giữa người dùng với phần cứng, giúp người dùng khai thác máy tính thông qua các lệnh và giao diện phù hợp. Đây là nội dung thuộc mức độ nhớ ."
  },
  {
    "id": 9,
    "section": "Hệ điều hành",
    "prompt": "Hệ điều hành hỗ trợ người dùng máy tính chủ yếu ở nội dung nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Tổ chức thực hiện chương trình và quản lý thiết bị của máy tính."
      },
      {
        "label": "B",
        "text": "Thiết kế logo và chỉnh sửa ảnh nghệ thuật."
      },
      {
        "label": "C",
        "text": "Viết mã nguồn thay cho mọi phần mềm ứng dụng."
      },
      {
        "label": "D",
        "text": "Thay thế hoàn toàn bộ xử lý trung tâm của máy tính."
      }
    ],
    "answer": "A",
    "explanation": "Hệ điều hành giúp tổ chức thực hiện các chương trình và quản lý thiết bị trong máy tính, bảo đảm hệ thống hoạt động ổn định. Câu hỏi yêu cầu nhớ lại vai trò cơ bản của hệ điều hành."
  },
  {
    "id": 10,
    "section": "Hệ điều hành",
    "prompt": "Vì sao máy tính cần có trình điều khiển ( driver ) để thiết bị phần cứng hoạt động đúng?",
    "options": [
      {
        "label": "A",
        "text": "Vì trình điều khiển dùng để thay thế hoàn toàn hệ điều hành."
      },
      {
        "label": "B",
        "text": "Vì trình điều khiển giúp tăng dung lượng lưu trữ của thiết bị."
      },
      {
        "label": "C",
        "text": "Vì trình điều khiển giúp hệ điều hành nhận biết, giao tiếp và điều khiển thiết bị phần cứng."
      },
      {
        "label": "D",
        "text": "Vì trình điều khiển có chức năng soạn thảo văn bản và xử lý dữ liệu."
      }
    ],
    "answer": "C",
    "explanation": "Trình điều khiển là phần mềm trung gian giúp hệ điều hành nhận biết và giao tiếp với thiết bị phần cứng như máy in, chuột, bàn phím, card âm thanh, card màn hình. Nhờ có trình điều khiển, hệ điều hành mới có thể gửi lệnh và điều khiển thiết bị hoạt động đúng chức năng. Câu hỏi này ở mức độ hiểu vì yêu cầu giải thích được nguyên nhân cần có trình điều khiển, không chỉ dừng ở việc nhớ định nghĩa."
  },
  {
    "id": 11,
    "section": "Hệ điều hành",
    "prompt": "Khi cài đặt một máy in mới vào máy tính, vì sao thường cần cài thêm trình điều khiển ( driver )?",
    "options": [
      {
        "label": "A",
        "text": "Vì trình điều khiển giúp máy in tự tạo ra giấy in."
      },
      {
        "label": "B",
        "text": "Vì trình điều khiển giúp hệ điều hành hiểu cách giao tiếp và điều khiển máy in."
      },
      {
        "label": "C",
        "text": "Vì trình điều khiển thay thế hoàn toàn phần mềm soạn thảo văn bản."
      },
      {
        "label": "D",
        "text": "Vì trình điều khiển làm tăng tốc độ kết nối Internet của máy tính."
      }
    ],
    "answer": "B",
    "explanation": "Trình điều khiển là phần mềm trung gian giúp hệ điều hành nhận biết và điều khiển thiết bị phần cứng. Khi cài máy in, nếu không có trình điều khiển phù hợp thì hệ điều hành có thể không hiểu cách gửi lệnh in. Câu hỏi này thuộc mức độ hiểu vì yêu cầu giải thích ý nghĩa thực tế của trình điều khiển."
  },
  {
    "id": 12,
    "section": "Hệ điều hành",
    "prompt": "Phát biểu nào sau đây giải thích đúng vai trò của trình điều khiển ( driver ) trong máy tính?",
    "options": [
      {
        "label": "A",
        "text": "Trình điều khiển là phần mềm dùng để tạo bài trình chiếu."
      },
      {
        "label": "B",
        "text": "Trình điều khiển là thiết bị lưu trữ dữ liệu cho hệ điều hành."
      },
      {
        "label": "C",
        "text": "Trình điều khiển giúp hệ điều hành làm việc được với từng thiết bị phần cứng cụ thể."
      },
      {
        "label": "D",
        "text": "Trình điều khiển có chức năng thay thế hoàn toàn bộ nhớ RAM."
      }
    ],
    "answer": "C",
    "explanation": "Mỗi thiết bị phần cứng có đặc điểm hoạt động riêng, vì vậy hệ điều hành cần trình điều khiển để giao tiếp đúng với thiết bị đó. Trình điều khiển không thay thế hệ điều hành mà hỗ trợ hệ điều hành điều khiển thiết bị. Đây là câu hỏi ở mức độ hiểu vì yêu cầu nắm được bản chất vai trò của trình điều khiển."
  },
  {
    "id": 13,
    "section": "Hệ điều hành",
    "prompt": "Nếu một thiết bị phần cứng đã gắn vào máy tính nhưng hoạt động không đúng hoặc không được nhận diện, điều đó thường cho thấy điều gì?",
    "options": [
      {
        "label": "A",
        "text": "Máy tính cần thay ngay bộ xử lý trung tâm."
      },
      {
        "label": "B",
        "text": "Thiết bị đó không cần hệ điều hành để hoạt động."
      },
      {
        "label": "C",
        "text": "Có thể trình điều khiển ( driver ) của thiết bị chưa được cài đặt đúng hoặc chưa phù hợp."
      },
      {
        "label": "D",
        "text": "Nguyên nhân chắc chắn do màn hình máy tính bị hỏng."
      }
    ],
    "answer": "C",
    "explanation": "Khi thiết bị phần cứng không được nhận diện hoặc hoạt động lỗi, một nguyên nhân phổ biến là trình điều khiển chưa được cài đúng hoặc không tương thích. Điều này cho thấy trình điều khiển có vai trò rất quan trọng trong việc kết nối giữa hệ điều hành và thiết bị. Câu hỏi thuộc mức độ hiểu vì yêu cầu suy ra nguyên nhân từ tình huống thực tế."
  },
  {
    "id": 14,
    "section": "Hệ điều hành",
    "prompt": "Vì sao nói trình điều khiển ( driver ) là một loại phần mềm?",
    "options": [
      {
        "label": "A",
        "text": "Vì trình điều khiển là bộ phận vật lý được gắn trong máy tính."
      },
      {
        "label": "B",
        "text": "Vì trình điều khiển là chương trình được cài đặt để hỗ trợ hệ điều hành điều khiển phần cứng."
      },
      {
        "label": "C",
        "text": "Vì trình điều khiển chỉ là tên gọi khác của bàn phím và chuột."
      },
      {
        "label": "D",
        "text": "Vì trình điều khiển dùng để thay thế mọi phần mềm ứng dụng."
      }
    ],
    "answer": "B",
    "explanation": "Trình điều khiển không phải là thiết bị phần cứng mà là chương trình phần mềm được cài vào máy tính. Nó có nhiệm vụ hỗ trợ hệ điều hành giao tiếp với thiết bị phần cứng. Câu hỏi này ở mức độ hiểu vì học sinh cần phân biệt được bản chất phần mềm của trình điều khiển."
  },
  {
    "id": 15,
    "section": "Hệ điều hành",
    "prompt": "Một học sinh cho rằng: “Chuột máy tính là phần mềm vì nó giúp điều khiển con trỏ trên màn hình”. Em hiểu nhận định này như thế nào?",
    "options": [
      {
        "label": "A",
        "text": "Nhận định đúng vì mọi thứ dùng để điều khiển máy tính đều là phần mềm."
      },
      {
        "label": "B",
        "text": "Nhận định chưa đúng vì chuột là thiết bị có thể cầm, chạm được nên thuộc phần cứng."
      },
      {
        "label": "C",
        "text": "Nhận định đúng vì chuột luôn đi kèm với hệ điều hành."
      },
      {
        "label": "D",
        "text": "Nhận định chưa đúng vì chuột là thiết bị lưu trữ dữ liệu."
      }
    ],
    "answer": "B",
    "explanation": "Chuột máy tính là thiết bị vật lý, có thể nhìn thấy và cầm được, nên thuộc phần cứng. Câu hỏi ở mức độ hiểu vì yêu cầu phân biệt bản chất của thiết bị dựa trên đặc điểm nhận diện, không chỉ nhớ tên gọi."
  },
  {
    "id": 16,
    "section": "Hệ điều hành",
    "prompt": "Vì sao hệ điều hành được xếp vào phần mềm chứ không phải phần cứng?",
    "options": [
      {
        "label": "A",
        "text": "Vì hệ điều hành được lắp trực tiếp vào bo mạch chủ."
      },
      {
        "label": "B",
        "text": "Vì hệ điều hành có thể cầm, chạm và thay linh kiện."
      },
      {
        "label": "C",
        "text": "Vì hệ điều hành là chương trình điều khiển hoạt động của máy tính, không có dạng vật lý cụ thể."
      },
      {
        "label": "D",
        "text": "Vì hệ điều hành chỉ dùng để kết nối bàn phím và chuột."
      }
    ],
    "answer": "C",
    "explanation": "Hệ điều hành là một chương trình được cài đặt vào máy tính để quản lý và điều phối hoạt động của hệ thống. Nó không có hình dạng vật lý như các thiết bị phần cứng. Câu hỏi thuộc mức độ hiểu vì yêu cầu giải thích dựa trên bản chất của phần mềm."
  },
  {
    "id": 17,
    "section": "Hệ điều hành",
    "prompt": "Một USB được cắm vào máy tính để lưu trữ dữ liệu. Dựa vào đặc điểm nhận diện, USB thuộc loại nào?",
    "options": [
      {
        "label": "A",
        "text": "Phần mềm vì dùng để chứa dữ liệu số."
      },
      {
        "label": "B",
        "text": "Phần cứng vì là thiết bị vật lý có thể cắm, tháo và sử dụng trực tiếp."
      },
      {
        "label": "C",
        "text": "Phần mềm vì hoạt động được khi có điện."
      },
      {
        "label": "D",
        "text": "Phần mềm vì có thể sao chép dữ liệu."
      }
    ],
    "answer": "B",
    "explanation": "USB là thiết bị có hình dạng vật lý, có thể cầm nắm, cắm vào cổng kết nối và tháo ra khỏi máy tính, nên thuộc phần cứng. Câu hỏi ở mức độ hiểu vì yêu cầu người học xác định bản chất của đối tượng dựa trên đặc điểm sử dụng thực tế."
  },
  {
    "id": 18,
    "section": "Hệ điều hành",
    "prompt": "Tại sao có thể nói Microsoft Word là phần mềm còn màn hình là phần cứng?",
    "options": [
      {
        "label": "A",
        "text": "Vì cả hai đều có thể nhìn thấy trên máy tính."
      },
      {
        "label": "B",
        "text": "Vì cả hai đều là bộ phận dùng để nhập dữ liệu."
      },
      {
        "label": "C",
        "text": "Vì Microsoft Word là chương trình được cài đặt, còn màn hình là thiết bị vật lý."
      },
      {
        "label": "D",
        "text": "Vì Microsoft Word thuộc thiết bị xuất còn màn hình thuộc thiết bị nhập."
      }
    ],
    "answer": "C",
    "explanation": "Microsoft Word là chương trình ứng dụng nên thuộc phần mềm, còn màn hình là thiết bị có thể nhìn thấy và lắp đặt được nên thuộc phần cứng. Câu hỏi thuộc mức độ hiểu vì yêu cầu giải thích sự khác nhau giữa hai khái niệm qua ví dụ cụ thể."
  },
  {
    "id": 19,
    "section": "Hệ điều hành",
    "prompt": "Thiết bị nào sau đây thuộc nhóm phần cứng của máy tính?",
    "options": [
      {
        "label": "A",
        "text": "Microsoft Word."
      },
      {
        "label": "B",
        "text": "Google Chrome."
      },
      {
        "label": "C",
        "text": "Bàn phím."
      },
      {
        "label": "D",
        "text": "Hệ điều hành Windows."
      }
    ],
    "answer": "C",
    "explanation": "Bàn phím là thiết bị có hình dạng vật lý, có thể nhìn thấy và sử dụng trực tiếp nên thuộc phần cứng. Câu hỏi này ở mức độ nhớ vì yêu cầu nhận biết một thiết bị phần cứng quen thuộc."
  },
  {
    "id": 20,
    "section": "Hệ điều hành",
    "prompt": "Mục nào sau đây là một phần mềm?",
    "options": [
      {
        "label": "A",
        "text": "Chuột máy tính."
      },
      {
        "label": "B",
        "text": "Màn hình."
      },
      {
        "label": "C",
        "text": "Máy in."
      },
      {
        "label": "D",
        "text": "Phần mềm PowerPoint."
      }
    ],
    "answer": "D",
    "explanation": "PowerPoint là chương trình ứng dụng được cài đặt trong máy tính nên thuộc phần mềm. Câu hỏi thuộc mức độ nhớ vì chỉ yêu cầu nhận diện đúng một ví dụ về phần mềm."
  },
  {
    "id": 21,
    "section": "Hệ điều hành",
    "prompt": "Trong các lựa chọn sau, đâu là thiết bị phần cứng dùng để lưu trữ dữ liệu?",
    "options": [
      {
        "label": "A",
        "text": "Windows."
      },
      {
        "label": "B",
        "text": "Paint."
      },
      {
        "label": "C",
        "text": "Ổ cứng."
      },
      {
        "label": "D",
        "text": "Trình duyệt web."
      }
    ],
    "answer": "C",
    "explanation": "Ổ cứng là thiết bị vật lý dùng để lưu trữ dữ liệu nên thuộc phần cứng. Đây là câu hỏi ở mức độ nhớ ."
  },
  {
    "id": 22,
    "section": "Hệ điều hành",
    "prompt": "Đâu là ví dụ về phần mềm hệ thống?",
    "options": [
      {
        "label": "A",
        "text": "Hệ điều hành Windows."
      },
      {
        "label": "B",
        "text": "Loa."
      },
      {
        "label": "C",
        "text": "Máy quét."
      },
      {
        "label": "D",
        "text": "Chuột."
      }
    ],
    "answer": "A",
    "explanation": "Hệ điều hành Windows là phần mềm hệ thống vì có nhiệm vụ quản lý và điều phối hoạt động của máy tính. Câu hỏi này thuộc mức độ nhớ vì yêu cầu nhận biết ví dụ đúng."
  },
  {
    "id": 23,
    "section": "Hệ điều hành",
    "prompt": "Thiết bị nào sau đây không phải là phần mềm?",
    "options": [
      {
        "label": "A",
        "text": "Microsoft Excel."
      },
      {
        "label": "B",
        "text": "Trình điều khiển ( driver )."
      },
      {
        "label": "C",
        "text": "Phần mềm diệt virus."
      },
      {
        "label": "D",
        "text": "Webcam."
      }
    ],
    "answer": "D",
    "explanation": "Webcam là thiết bị vật lý dùng để thu hình ảnh nên thuộc phần cứng, không phải phần mềm. Câu hỏi ở mức độ nhớ vì yêu cầu nhận biết đúng một thiết bị phần cứng."
  },
  {
    "id": 24,
    "section": "Hệ điều hành",
    "prompt": "Control Panel trong hệ điều hành Windows chủ yếu được dùng để làm gì?",
    "options": [
      {
        "label": "A",
        "text": "Soạn thảo văn bản và tạo bảng tính."
      },
      {
        "label": "B",
        "text": "Quản lý, thiết lập và thay đổi các cấu hình của hệ thống máy tính."
      },
      {
        "label": "C",
        "text": "Vẽ hình và chỉnh sửa ảnh."
      },
      {
        "label": "D",
        "text": "Tạo bài trình chiếu phục vụ học tập."
      }
    ],
    "answer": "B",
    "explanation": "Control Panel là công cụ trong Windows dùng để quản lý và thay đổi các thiết lập của hệ thống như thiết bị, mạng, tài khoản người dùng, ngày giờ,... Câu hỏi này ở mức độ nhớ vì yêu cầu nhận biết chức năng cơ bản của Control Panel."
  },
  {
    "id": 25,
    "section": "Hệ điều hành",
    "prompt": "Mục nào sau đây có thể được quản lý thông qua Control Panel?",
    "options": [
      {
        "label": "A",
        "text": "Soạn bài thuyết trình, bài báo cáo."
      },
      {
        "label": "B",
        "text": "Chỉnh sửa video, hình ảnh."
      },
      {
        "label": "C",
        "text": "Chương trình và các thiết lập hệ thống."
      },
      {
        "label": "D",
        "text": "Lập trình trò chơi điện tử."
      }
    ],
    "answer": "C",
    "explanation": "Control Panel cho phép người dùng quản lý nhiều thành phần của hệ thống như thiết bị, chương trình, mạng, tài khoản người dùng và các thiết lập khác. Đây là câu hỏi ở mức độ nhớ ."
  },
  {
    "id": 26,
    "section": "Hệ điều hành",
    "prompt": "Khi muốn gỡ bỏ một chương trình đã cài đặt trong máy tính, người dùng có thể sử dụng công cụ nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Microsoft Word."
      },
      {
        "label": "B",
        "text": "Control Panel."
      },
      {
        "label": "C",
        "text": "Paint."
      },
      {
        "label": "D",
        "text": "Recycle Bin."
      }
    ],
    "answer": "B",
    "explanation": "Trong Windows, Control Panel có mục cho phép người dùng quản lý chương trình, bao gồm việc gỡ bỏ phần mềm đã cài đặt. Câu hỏi này thuộc mức độ nhớ vì yêu cầu nhận biết công cụ phù hợp."
  },
  {
    "id": 27,
    "section": "Hệ điều hành",
    "prompt": "Khi muốn thay đổi ngày giờ của máy tính trong Windows, người dùng thường sử dụng công cụ nào?",
    "options": [
      {
        "label": "A",
        "text": "Microsoft Excel."
      },
      {
        "label": "B",
        "text": "Paint."
      },
      {
        "label": "C",
        "text": "Control Panel."
      },
      {
        "label": "D",
        "text": "Trình duyệt web."
      }
    ],
    "answer": "C",
    "explanation": "Control Panel là công cụ cho phép người dùng thiết lập và thay đổi nhiều cấu hình của hệ thống, trong đó có ngày giờ. Câu hỏi này thuộc mức độ nhớ vì yêu cầu nhận biết đúng công cụ."
  },
  {
    "id": 28,
    "section": "Hệ điều hành",
    "prompt": "Phát biểu nào sau đây đúng về Control Panel?",
    "options": [
      {
        "label": "A",
        "text": "Là phần mềm dùng để soạn thảo văn bản."
      },
      {
        "label": "B",
        "text": "Là công cụ chỉ dùng để vẽ hình trong máy tính."
      },
      {
        "label": "C",
        "text": "Là thiết bị phần cứng giúp điều khiển máy tính."
      },
      {
        "label": "D",
        "text": "Là công cụ hỗ trợ quản lý và thay đổi các thiết lập của hệ thống."
      }
    ],
    "answer": "D",
    "explanation": "Control Panel là công cụ trong hệ điều hành Windows, được dùng để quản lý và thay đổi các thiết lập hệ thống như thiết bị, tài khoản người dùng, mạng, ngày giờ và chương trình. Đây là câu hỏi ở mức độ nhớ ."
  },
  {
    "id": 29,
    "section": "Hệ điều hành",
    "prompt": "Folder trong máy tính có vai trò chính nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Dùng để soạn thảo văn bản."
      },
      {
        "label": "B",
        "text": "Dùng để chứa và sắp xếp tệp tin, thư mục con."
      },
      {
        "label": "C",
        "text": "Dùng để cài đặt hệ điều hành."
      },
      {
        "label": "D",
        "text": "Dùng để kết nối máy tính với Internet."
      }
    ],
    "answer": "B",
    "explanation": "Folder có vai trò chứa và tổ chức các tệp tin, thư mục con một cách khoa học, giúp người dùng dễ quản lý dữ liệu. Câu hỏi này ở mức độ nhớ vì yêu cầu nhận biết vai trò cơ bản của folder."
  },
  {
    "id": 30,
    "section": "Hệ điều hành",
    "prompt": "Khi muốn tạo một folder mới trong máy tính, người dùng thực hiện thao tác nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Chọn Delete."
      },
      {
        "label": "B",
        "text": "Chọn Rename."
      },
      {
        "label": "C",
        "text": "Chọn New Folder."
      },
      {
        "label": "D",
        "text": "Chọn Print."
      }
    ],
    "answer": "C",
    "explanation": "Để tạo thư mục mới, người dùng thường sử dụng lệnh New Folder . Câu hỏi thuộc mức độ nhớ vì yêu cầu nhận biết thao tác cơ bản."
  },
  {
    "id": 31,
    "section": "Hệ điều hành",
    "prompt": "Lệnh Rename đối với folder được dùng để làm gì?",
    "options": [
      {
        "label": "A",
        "text": "Xóa folder khỏi máy tính."
      },
      {
        "label": "B",
        "text": "Đổi tên folder."
      },
      {
        "label": "C",
        "text": "Sao chép folder sang nơi khác."
      },
      {
        "label": "D",
        "text": "Mở folder để xem nội dung."
      }
    ],
    "answer": "B",
    "explanation": "Lệnh Rename có chức năng đổi tên thư mục mà không làm thay đổi nội dung bên trong. Đây là câu hỏi ở mức độ nhớ ."
  },
  {
    "id": 32,
    "section": "Hệ điều hành",
    "prompt": "Nếu muốn lưu các tệp học tập theo từng môn riêng biệt, người dùng nên làm gì?",
    "options": [
      {
        "label": "A",
        "text": "Xóa hết các tệp cũ."
      },
      {
        "label": "B",
        "text": "Đặt tất cả tệp vào cùng một vị trí."
      },
      {
        "label": "C",
        "text": "Tạo các folder riêng cho từng môn học."
      },
      {
        "label": "D",
        "text": "Đổi tên tất cả tệp thành giống nhau."
      }
    ],
    "answer": "C",
    "explanation": "Việc tạo các folder riêng cho từng môn học giúp sắp xếp dữ liệu rõ ràng, dễ tìm kiếm và quản lý. Câu hỏi này ở mức độ hiểu vì yêu cầu hiểu ý nghĩa thực tế của việc dùng folder."
  },
  {
    "id": 33,
    "section": "Hệ điều hành",
    "prompt": "Một học sinh đổi tên folder từ “TaiLieu” thành “TaiLieuTinHoc”. Điều gì xảy ra sau thao tác này?",
    "options": [
      {
        "label": "A",
        "text": "Toàn bộ tệp trong folder bị xóa."
      },
      {
        "label": "B",
        "text": "Folder bị chuyển sang ổ đĩa khác."
      },
      {
        "label": "C",
        "text": "Folder chỉ thay đổi tên, nội dung bên trong vẫn giữ nguyên."
      },
      {
        "label": "D",
        "text": "Folder tự động trở thành tệp văn bản."
      }
    ],
    "answer": "C",
    "explanation": "Khi sử dụng lệnh Rename , chỉ tên thư mục thay đổi, còn các tệp và thư mục con bên trong vẫn được giữ nguyên. Câu hỏi thuộc mức độ hiểu ."
  },
  {
    "id": 34,
    "section": "Hệ điều hành",
    "prompt": "Vì sao nên sử dụng folder khi lưu trữ dữ liệu trong máy tính?",
    "options": [
      {
        "label": "A",
        "text": "Vì folder làm cho máy tính chạy nhanh hơn mọi trường hợp."
      },
      {
        "label": "B",
        "text": "Vì folder có thể thay thế hoàn toàn phần mềm ứng dụng."
      },
      {
        "label": "C",
        "text": "Vì folder giúp sắp xếp dữ liệu gọn gàng, thuận tiện cho việc tìm kiếm và quản lý."
      },
      {
        "label": "D",
        "text": "Vì folder là công cụ dùng để kết nối mạng."
      }
    ],
    "answer": "C",
    "explanation": "Folder giúp người dùng phân loại và tổ chức dữ liệu theo từng nhóm, từ đó việc tìm kiếm và quản lý trở nên thuận tiện hơn. Câu hỏi này ở mức độ hiểu vì yêu cầu giải thích ý nghĩa của folder trong thực tế."
  },
  {
    "id": 35,
    "section": "Hệ điều hành",
    "prompt": "Một sinh viên lỡ xóa nhầm tệp baitap.docx trên màn hình nền bằng phím Delete . Để khôi phục lại tệp này về vị trí cũ, học sinh nên thực hiện thao tác nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Mở Control Panel và chọn Rename."
      },
      {
        "label": "B",
        "text": "Mở Recycle Bin, chọn tệp baitap.docx rồi dùng lệnh Restore."
      },
      {
        "label": "C",
        "text": "Tắt máy tính rồi khởi động lại."
      },
      {
        "label": "D",
        "text": "Mở Paint để tìm lại tệp đã xóa."
      }
    ],
    "answer": "B",
    "explanation": "Khi tệp bị xóa bằng phím Delete , tệp thường được chuyển vào Recycle Bin. Để đưa tệp trở lại vị trí ban đầu, cần mở Recycle Bin, chọn đúng tệp đã xóa và dùng lệnh Restore . Câu hỏi này ở mức độ vận dụng vì yêu cầu áp dụng kiến thức về Recycle Bin vào tình huống cụ thể."
  },
  {
    "id": 36,
    "section": "Hệ điều hành",
    "prompt": "Sau khi dọn dẹp máy tính, một bạn muốn xóa hẳn các tệp đang nằm trong Recycle Bin để giải phóng dung lượng lưu trữ. Bạn đó nên làm gì?",
    "options": [
      {
        "label": "A",
        "text": "Đổi tên Recycle Bin."
      },
      {
        "label": "B",
        "text": "Chọn New Folder trong Recycle Bin."
      },
      {
        "label": "C",
        "text": "Mở Recycle Bin và chọn lệnh Empty Recycle Bin."
      },
      {
        "label": "D",
        "text": "Mở Microsoft Word rồi lưu lại."
      }
    ],
    "answer": "C",
    "explanation": "Recycle Bin là nơi lưu tạm các tệp đã xóa. Nếu muốn xóa hoàn toàn các tệp trong đó để giải phóng dung lượng, người dùng cần sử dụng lệnh Empty Recycle Bin . Câu hỏi thuộc mức độ vận dụng vì yêu cầu chọn thao tác phù hợp trong tình huống thực tế."
  },
  {
    "id": 37,
    "section": "Hệ điều hành",
    "prompt": "Một sinh viên xóa nhầm ảnh anh_lop.jpg , sau đó mở Recycle Bin và thấy tệp này vẫn còn trong danh sách. Để tiếp tục sử dụng ảnh trong thư mục cũ, học sinh cần làm gì?",
    "options": [
      {
        "label": "A",
        "text": "Chọn Delete một lần nữa để ảnh hiện lại."
      },
      {
        "label": "B",
        "text": "Chọn tệp anh_lop.jpg và thực hiện lệnh Restore."
      },
      {
        "label": "C",
        "text": "Đổi tên tệp trong Recycle Bin."
      },
      {
        "label": "D",
        "text": "Sao chép Recycle Bin ra USB."
      }
    ],
    "answer": "B",
    "explanation": "Nếu tệp vẫn còn trong Recycle Bin, người dùng có thể khôi phục tệp đó về vị trí ban đầu bằng lệnh Restore . Câu hỏi ở mức độ vận dụng vì yêu cầu sử dụng đúng chức năng của Recycle Bin trong một tình huống cụ thể."
  },
  {
    "id": 38,
    "section": "Hệ điều hành",
    "prompt": "Một bạn đã kiểm tra kỹ các tệp trong Recycle Bin và chắc chắn không cần dùng lại nữa. Trong trường hợp này, thao tác phù hợp nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Giữ nguyên các tệp trong Recycle Bin mãi mãi."
      },
      {
        "label": "B",
        "text": "Đổi tên từng tệp trong Recycle Bin."
      },
      {
        "label": "C",
        "text": "Khôi phục tất cả các tệp về Desktop."
      },
      {
        "label": "D",
        "text": "Xóa toàn bộ các tệp trong Recycle Bin bằng lệnh Empty Recycle Bin."
      }
    ],
    "answer": "D",
    "explanation": "Khi đã chắc chắn không cần sử dụng lại các tệp đã xóa, người dùng có thể làm trống Recycle Bin để xóa hẳn các tệp đó khỏi hệ thống. Câu hỏi này thuộc mức độ vận dụng vì yêu cầu lựa chọn hành động thích hợp theo tình huống."
  },
  {
    "id": 39,
    "section": "Hệ điều hành",
    "prompt": "Một sinh viên muốn kiểm tra lại xem tệp vừa xóa có còn khả năng khôi phục hay không. Em nên hướng dẫn học sinh đó làm gì trước tiên?",
    "options": [
      {
        "label": "A",
        "text": "Mở Paint để kiểm tra."
      },
      {
        "label": "B",
        "text": "Mở Control Panel để cài lại hệ điều hành."
      },
      {
        "label": "C",
        "text": "Mở Recycle Bin để xem tệp đã xóa còn nằm trong đó hay không."
      },
      {
        "label": "D",
        "text": "Khởi động lại máy tính nhiều lần."
      }
    ],
    "answer": "C",
    "explanation": "Khi cần kiểm tra khả năng khôi phục một tệp vừa xóa, bước đầu tiên là mở Recycle Bin để xem tệp đó còn được lưu tạm trong đó hay không. Nếu còn, người dùng có thể thực hiện khôi phục. Câu hỏi thuộc mức độ vận dụng vì yêu cầu áp dụng kiến thức vào cách xử lý thực tế."
  },
  {
    "id": 40,
    "section": "Hệ điều hành",
    "prompt": "Trong các phần mềm sau, phần mềm nào không phải là hệ điều hành?",
    "options": [
      {
        "label": "A",
        "text": "Ubuntu."
      },
      {
        "label": "B",
        "text": "Android."
      },
      {
        "label": "C",
        "text": "macOS."
      },
      {
        "label": "D",
        "text": "Google Chrome."
      }
    ],
    "answer": "D",
    "explanation": "Ubuntu, Android và macOS đều là các hệ điều hành dùng để quản lý và điều phối hoạt động của thiết bị. Google Chrome là trình duyệt web, thuộc nhóm phần mềm ứng dụng, nên không phải là hệ điều hành. Câu hỏi này gây nhiễu hơn vì các tên gọi đều là phần mềm quen thuộc, học sinh cần phân biệt giữa hệ điều hành và phần mềm ứng dụng."
  },
  {
    "id": 41,
    "section": "Hệ điều hành",
    "prompt": "Một nhóm sinh viên đang phân loại các phần mềm sau vào hai nhóm: hệ điều hành và phần mềm ứng dụng : Ubuntu, Android, Microsoft Excel, iOS. Nếu cần chọn ra một phần mềm không thuộc nhóm hệ điều hành , lựa chọn nào dưới đây là đúng?",
    "options": [
      {
        "label": "A",
        "text": "Ubuntu."
      },
      {
        "label": "B",
        "text": "Android."
      },
      {
        "label": "C",
        "text": "Microsoft Excel."
      },
      {
        "label": "D",
        "text": "iOS."
      }
    ],
    "answer": "C",
    "explanation": "Ubuntu, Android và iOS đều là hệ điều hành. Microsoft Excel là phần mềm ứng dụng dùng để xử lý bảng tính, không phải là hệ điều hành. Câu hỏi ở mức độ cao hơn vì học sinh phải tổng hợp kiến thức phân loại nhiều phần mềm rồi mới xác định được đáp án đúng."
  },
  {
    "id": 42,
    "section": "Hệ điều hành",
    "prompt": "Một cửa hàng công nghệ giới thiệu 4 sản phẩm phần mềm gồm: Debian, macOS, Win- dows 11 và Adobe Photoshop. Nếu cần chọn ra phần mềm không có chức năng quản lý và điều phối hoạt động của máy tính , đáp án nào là phù hợp nhất?",
    "options": [
      {
        "label": "A",
        "text": "Debian."
      },
      {
        "label": "B",
        "text": "macOS."
      },
      {
        "label": "C",
        "text": "Windows 11."
      },
      {
        "label": "D",
        "text": "Adobe Photoshop."
      }
    ],
    "answer": "D",
    "explanation": "Debian, macOS và Windows 11 đều là hệ điều hành. Adobe Photoshop là phần mềm ứng dụng dùng để chỉnh sửa ảnh, không có vai trò quản lý toàn bộ hệ thống máy tính. Câu hỏi đòi hỏi người học liên hệ vai trò của hệ điều hành để loại trừ phương án nhiễu."
  },
  {
    "id": 43,
    "section": "Hệ điều hành",
    "prompt": "Khi xây dựng sơ đồ “Hệ điều hành – Phần mềm ứng dụng”, một sinh viên dự kiến đặt 4 phần mềm sau vào sơ đồ: Fedora, iPadOS, Microsoft Word, Ubuntu. Nếu chỉ được chọn một phần mềm để đưa vào nhánh “không phải hệ điều hành”, em chọn phần mềm nào?",
    "options": [
      {
        "label": "A",
        "text": "Fedora."
      },
      {
        "label": "B",
        "text": "iPadOS."
      },
      {
        "label": "C",
        "text": "Ubuntu."
      },
      {
        "label": "D",
        "text": "Zoom."
      }
    ],
    "answer": "D",
    "explanation": "Fedora, iPadOS và Ubuntu đều là hệ điều hành. Microsoft Word là phần mềm ứng dụng soạn thảo văn bản nên không phải hệ điều hành. Câu hỏi ở mức độ tổng hợp vì học sinh phải đặt các đối tượng vào sơ đồ phân loại trước khi chọn đáp án đúng."
  },
  {
    "id": 44,
    "section": "Hệ điều hành",
    "prompt": "Một bài trình chiếu giới thiệu bốn phần mềm: Windows Server, Kali Linux, Android TV và Zoom. Nếu mục tiêu của bài là liệt kê các hệ điều hành , thì phần mềm nào dưới đây cần bị loại ra khỏi danh sách?",
    "options": [
      {
        "label": "A",
        "text": "Windows Server."
      },
      {
        "label": "B",
        "text": "Kali Linux."
      },
      {
        "label": "C",
        "text": "Android TV."
      },
      {
        "label": "D",
        "text": "Zoom."
      }
    ],
    "answer": "D",
    "explanation": "Windows Server, Kali Linux và Android TV đều là các hệ điều hành hoặc biến thể hệ điều hành dành cho những thiết bị, môi trường khác nhau. Zoom là phần mềm ứng dụng dùng cho họp trực tuyến, không phải là hệ điều hành. Câu hỏi có độ nhiễu cao hơn vì các tên phần mềm đều quen thuộc và người học phải tổng hợp kiến thức để phân loại đúng."
  },
  {
    "id": 45,
    "section": "Hệ điều hành",
    "prompt": "Vì sao nói virus máy tính là một mối nguy hiểm đối với người sử dụng máy tính?",
    "options": [
      {
        "label": "A",
        "text": "Vì virus giúp máy tính chạy nhanh hơn bình thường."
      },
      {
        "label": "B",
        "text": "Vì virus có chức năng sắp xếp dữ liệu tự động."
      },
      {
        "label": "C",
        "text": "Vì virus có thể xâm nhập, phá hoại dữ liệu và làm ảnh hưởng đến hoạt động của hệ thống."
      },
      {
        "label": "D",
        "text": "Vì virus là công cụ dùng để cài đặt phần mềm mới."
      }
    ],
    "answer": "C",
    "explanation": "Virus máy tính là chương trình có khả năng xâm nhập vào hệ thống, làm hỏng dữ liệu, gây lỗi phần mềm, làm chậm máy hoặc đánh cắp thông tin. Câu hỏi này ở mức độ hiểu vì yêu cầu giải thích được vì sao virus gây nguy hiểm cho máy tính."
  },
  {
    "id": 46,
    "section": "Hệ điều hành",
    "prompt": "Một sinh viên nhận được tệp đính kèm từ một email lạ và định mở ngay trên máy tính. Vì sao hành động này có thể gây rủi ro?",
    "options": [
      {
        "label": "A",
        "text": "Vì mọi tệp đính kèm đều làm máy tính tăng dung lượng bộ nhớ."
      },
      {
        "label": "B",
        "text": "Vì email lạ luôn chứa phần mềm học tập."
      },
      {
        "label": "C",
        "text": "Vì tệp đính kèm từ nguồn không rõ có thể chứa virus hoặc mã độc xâm nhập vào máy tính."
      },
      {
        "label": "D",
        "text": "Vì mở email sẽ tự động xóa hệ điều hành."
      }
    ],
    "answer": "C",
    "explanation": "Tệp đính kèm từ nguồn không rõ ràng có thể chứa virus hoặc mã độc. Khi mở ra, người dùng có thể vô tình làm cho virus xâm nhập vào máy tính. Câu hỏi ở mức độ hiểu vì yêu cầu người học nhận ra nguy cơ từ một tình huống thực tế."
  },
  {
    "id": 47,
    "section": "Hệ điều hành",
    "prompt": "Vì sao cần cài đặt và cập nhật phần mềm diệt virus thường xuyên trên máy tính?",
    "options": [
      {
        "label": "A",
        "text": "Vì phần mềm diệt virus giúp thay thế hệ điều hành."
      },
      {
        "label": "B",
        "text": "Vì phần mềm diệt virus dùng để soạn thảo văn bản."
      },
      {
        "label": "C",
        "text": "Vì phần mềm diệt virus giúp phát hiện, ngăn chặn và xử lý các mối đe dọa mới."
      },
      {
        "label": "D",
        "text": "Vì phần mềm diệt virus làm tăng kích thước màn hình."
      }
    ],
    "answer": "C",
    "explanation": "Phần mềm diệt virus giúp phát hiện và ngăn chặn các chương trình độc hại. Việc cập nhật thường xuyên giúp phần mềm nhận diện được nhiều loại virus mới hơn. Câu hỏi này thuộc mức độ hiểu vì yêu cầu giải thích ý nghĩa của biện pháp phòng chống virus."
  },
  {
    "id": 48,
    "section": "Hệ điều hành",
    "prompt": "Một máy tính đột nhiên chạy chậm bất thường, xuất hiện nhiều cửa sổ lạ và một số tệp bị lỗi không mở được. Những dấu hiệu này thường cho thấy điều gì?",
    "options": [
      {
        "label": "A",
        "text": "Máy tính đang hoạt động hoàn toàn bình thường."
      },
      {
        "label": "B",
        "text": "Người dùng vừa cài đúng trình điều khiển."
      },
      {
        "label": "C",
        "text": "Máy tính có thể đã bị nhiễm virus hoặc phần mềm độc hại."
      },
      {
        "label": "D",
        "text": "Đó là dấu hiệu cho thấy màn hình sắp hỏng hoàn toàn."
      }
    ],
    "answer": "C",
    "explanation": "Máy tính chạy chậm, xuất hiện thông báo lạ hoặc dữ liệu bị lỗi là những dấu hiệu thường gặp khi hệ thống bị nhiễm virus hay mã độc. Câu hỏi ở mức độ hiểu vì yêu cầu suy ra khả năng xảy ra từ các biểu hiện thực tế."
  },
  {
    "id": 49,
    "section": "Hệ điều hành",
    "prompt": "Biện pháp nào dưới đây có ý nghĩa nhất trong việc phòng chống virus máy tính?",
    "options": [
      {
        "label": "A",
        "text": "Mở mọi tệp tải về để kiểm tra nhanh nội dung."
      },
      {
        "label": "B",
        "text": "Cắm các thiết bị lạ vào máy tính mà không cần kiểm tra."
      },
      {
        "label": "C",
        "text": "Chỉ tải tệp từ nguồn tin cậy và quét kiểm tra trước khi sử dụng."
      },
      {
        "label": "D",
        "text": "Tắt máy tính ngay sau mỗi lần truy cập Internet."
      }
    ],
    "answer": "C",
    "explanation": "Một biện pháp quan trọng để phòng chống virus là chỉ sử dụng tệp từ nguồn đáng tin cậy và quét kiểm tra trước khi mở. Điều này giúp hạn chế nguy cơ virus xâm nhập vào hệ thống. Câu hỏi thuộc mức độ hiểu vì yêu cầu nhận ra ý nghĩa của hành động phòng tránh trong thực tế."
  },
  {
    "id": 50,
    "section": "Microsoft Word",
    "prompt": "Vì sao trong Microsoft Word người dùng cần sử dụng Section Break khi soạn thảo một văn bản dài?",
    "options": [
      {
        "label": "A",
        "text": "Vì Section Break giúp kiểm tra và sửa lỗi chính tả trong từng phần văn bản."
      },
      {
        "label": "B",
        "text": "Vì Section Break giúp chia tài liệu thành các phần để định dạng riêng biệt."
      },
      {
        "label": "C",
        "text": "Vì Section Break giúp chèn nhanh hình ảnh và bảng biểu vào tài liệu."
      },
      {
        "label": "D",
        "text": "Vì Section Break giúp thay đổi nội dung văn bản một cách tự động."
      }
    ],
    "answer": "B",
    "explanation": "Section Break được dùng để chia tài liệu thành các phần riêng biệt, từ đó mỗi phần có thể có cách định dạng khác nhau như hướng giấy, số trang, đầu trang hoặc chân trang. Câu hỏi này ở mức độ hiểu vì yêu cầu giải thích công dụng của Section Break ."
  },
  {
    "id": 51,
    "section": "Microsoft Word",
    "prompt": "Một học sinh muốn phần mở đầu của tài liệu dùng khổ giấy dọc, còn phần phụ lục dùng khổ giấy ngang. Vì sao nên dùng Section Break ?",
    "options": [
      {
        "label": "A",
        "text": "Vì Section Break giúp thay đổi màu chữ và kiểu chữ trong từng phần tài liệu."
      },
      {
        "label": "B",
        "text": "Vì Section Break giúp chèn bảng biểu vào đúng vị trí trong văn bản dài."
      },
      {
        "label": "C",
        "text": "Vì Section Break cho phép mỗi phần của tài liệu có thiết lập trang khác nhau."
      },
      {
        "label": "D",
        "text": "Vì Section Break làm cho toàn bộ tài liệu có chung một kiểu trình bày."
      }
    ],
    "answer": "C",
    "explanation": "Khi cần các phần khác nhau của cùng một tài liệu có hướng giấy hoặc bố cục khác nhau, người dùng phải sử dụng Section Break để tách chúng thành các section độc lập. Câu hỏi này thuộc mức độ hiểu ."
  },
  {
    "id": 52,
    "section": "Microsoft Word",
    "prompt": "Tại sao Section Break thường được dùng khi cần đánh số trang khác nhau giữa các phần của văn bản?",
    "options": [
      {
        "label": "A",
        "text": "Vì Section Break giúp thay đổi cỡ chữ và khoảng cách dòng trong văn bản."
      },
      {
        "label": "B",
        "text": "Vì Section Break cho phép mỗi phần của tài liệu có kiểu đánh số trang riêng."
      },
      {
        "label": "C",
        "text": "Vì Section Break giúp xóa toàn bộ số trang đã chèn trước đó trong tài liệu."
      },
      {
        "label": "D",
        "text": "Vì Section Break chỉ có tác dụng căn lề đều hai bên cho văn bản."
      }
    ],
    "answer": "B",
    "explanation": "Section Break cho phép chia tài liệu thành nhiều phần độc lập, từ đó mỗi phần có thể bắt đầu lại từ số 1 hoặc dùng một kiểu đánh số trang khác. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 53,
    "section": "Microsoft Word",
    "prompt": "Một tài liệu cần có đầu trang khác nhau giữa phần báo cáo chính và phần phụ lục. Ý nghĩa của việc dùng Section Break trong trường hợp này là gì?",
    "options": [
      {
        "label": "A",
        "text": "Giúp sao chép toàn bộ nội dung từ phần này sang phần khác của tài liệu."
      },
      {
        "label": "B",
        "text": "Giúp kiểm tra nhanh lỗi ngữ pháp và lỗi chính tả trong từng phần văn bản."
      },
      {
        "label": "C",
        "text": "Giúp tạo các phần riêng để thiết lập đầu trang và chân trang theo từng phần."
      },
      {
        "label": "D",
        "text": "Giúp chèn nhanh các ký hiệu toán học và công thức vào trong tài liệu."
      }
    ],
    "answer": "C",
    "explanation": "Khi cần đầu trang hoặc chân trang khác nhau giữa các phần của tài liệu, người dùng phải chia tài liệu thành các section riêng bằng Section Break . Câu hỏi này thuộc mức độ hiểu ."
  },
  {
    "id": 54,
    "section": "Microsoft Word",
    "prompt": "Một bạn cho rằng: “Chỉ cần nhấn Enter nhiều lần là có thể thay thế hoàn toàn Section Break trong Word”. Em hiểu nhận định này như thế nào?",
    "options": [
      {
        "label": "A",
        "text": "Đúng vì nhấn Enter nhiều lần cũng tạo được các phần định dạng độc lập trong tài liệu."
      },
      {
        "label": "B",
        "text": "Đúng vì nhấn Enter và Section Break đều có cùng chức năng chia phần văn bản."
      },
      {
        "label": "C",
        "text": "Chưa đúng vì nhấn Enter chỉ tạo dòng trống, còn Section Break tạo section riêng."
      },
      {
        "label": "D",
        "text": "Sai vì nhấn Enter nhiều lần sẽ làm mất toàn bộ định dạng đã thiết lập của tài liệu."
      }
    ],
    "answer": "C",
    "explanation": "Nhấn Enter chỉ tạo thêm dòng hoặc đoạn mới, không thể tạo ra các phần độc lập về mặt bố cục và định dạng trang. Chỉ Section Break mới cho phép tách tài liệu thành các section riêng. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 55,
    "section": "Microsoft Word",
    "prompt": "Muốn chèn số trang vào văn bản trong Microsoft Word, người dùng thường sử dụng nhóm lệnh nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Tab Home, nhóm lệnh Font để chọn kiểu chữ cho số trang."
      },
      {
        "label": "B",
        "text": "Tab Insert, chọn Page Number để chèn số trang vào tài liệu."
      },
      {
        "label": "C",
        "text": "Tab Review, chọn Spelling để tạo vị trí đặt số trang tự động."
      },
      {
        "label": "D",
        "text": "Tab Layout, chọn Margins để hiển thị số trang ở cuối mỗi trang."
      }
    ],
    "answer": "B",
    "explanation": "Để chèn số trang trong Microsoft Word, người dùng thường vào tab Insert rồi chọn lệnh Page Number . Câu hỏi này ở mức độ vận dụng vì yêu cầu áp dụng hiểu biết về thao tác thực tế trong Word."
  },
  {
    "id": 56,
    "section": "Microsoft Word",
    "prompt": "Một sinh viên muốn tài liệu Word có số trang ở cuối mỗi trang. Cách thực hiện phù hợp nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Vào tab Home và nhập số trang thủ công ở cuối từng trang của tài liệu."
      },
      {
        "label": "B",
        "text": "Vào tab Design và chọn đổi màu cho phần cuối của tất cả các trang văn bản."
      },
      {
        "label": "C",
        "text": "Vào tab Insert, chọn Page Number rồi chọn vị trí hiển thị ở cuối trang."
      },
      {
        "label": "D",
        "text": "Vào tab Review và chọn tính năng đếm số trang trong toàn bộ tài liệu Word."
      }
    ],
    "answer": "C",
    "explanation": "Để số trang xuất hiện ở cuối mỗi trang, người dùng vào Insert → Page Number rồi chọn vị trí ở cuối trang. Câu hỏi thuộc mức độ vận dụng vì yêu cầu chọn đúng cách làm trong một tình huống cụ thể."
  },
  {
    "id": 57,
    "section": "Microsoft Word",
    "prompt": "Nếu muốn trang đầu tiên của tài liệu được soạn bằng Microsoft Word, không hiển thị số trang, nhưng các trang sau vẫn được đánh số, người dùng nên chọn thiết lập nào?",
    "options": [
      {
        "label": "A",
        "text": "Chèn thêm một bảng ở đầu tài liệu để che phần hiển thị số trang của trang đầu."
      },
      {
        "label": "B",
        "text": "Chọn tùy chọn Different First Page để trang đầu khác với các trang còn lại."
      },
      {
        "label": "C",
        "text": "Tăng lề trên của trang đầu để số trang tự động chuyển xuống trang kế tiếp của tài liệu."
      },
      {
        "label": "D",
        "text": "Xóa toàn bộ chân trang của tài liệu rồi nhập lại số trang bằng tay từ trang thứ hai."
      }
    ],
    "answer": "B",
    "explanation": "Khi muốn bỏ số trang ở trang đầu nhưng vẫn giữ số trang ở các trang sau, người dùng thường chọn tùy chọn Different First Page . Câu hỏi này ở mức độ vận dụng vì yêu cầu hiểu và áp dụng đúng thao tác trong Word."
  },
  {
    "id": 58,
    "section": "Microsoft Word",
    "prompt": "Một tài liệu được soạn bằng Microsoft Word, có trang bìa ở đầu, người soạn muốn trang bìa không đánh số và trang kế tiếp hiển thị là số 2. Cách hiểu nào sau đây là phù hợp nhất?",
    "options": [
      {
        "label": "A",
        "text": "Cần xóa trang bìa khỏi tài liệu rồi chèn lại số trang từ đầu cho phần nội dung chính."
      },
      {
        "label": "B",
        "text": "Cần nhập thủ công số 2 vào trang thứ hai vì Word không hỗ trợ đánh số tự động."
      },
      {
        "label": "C",
        "text": "Cần chèn Page Number và thiết lập để trang đầu không hiện số, còn trang sau tiếp tục đánh số."
      },
      {
        "label": "D",
        "text": "Cần đổi toàn bộ văn bản sang chế độ hai cột thì số trang mới bắt đầu từ trang thứ hai."
      }
    ],
    "answer": "C",
    "explanation": "Trong trường hợp có trang bìa, người dùng có thể chèn số trang cho toàn bộ tài liệu rồi chọn Different First Page để ẩn số trang ở trang đầu. Khi đó, trang tiếp theo vẫn có thể mang số 2 theo thứ tự tự động. Câu hỏi thuộc mức độ hiểu/vận dụng ."
  },
  {
    "id": 59,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, Một sinh viên muốn phần nội dung chính của báo cáo bắt đầu hiển thị số trang từ 3, trong khi trước đó đã có trang bìa và mục lục. Cách xử lý phù hợp nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Đánh số thủ công từng trang trong tài liệu để bảo đảm phần nội dung bắt đầu từ số 3."
      },
      {
        "label": "B",
        "text": "Xóa hết các trang đầu rồi soạn lại tài liệu từ phần nội dung chính để dễ đánh số hơn."
      },
      {
        "label": "C",
        "text": "Dùng Section Break để chia phần tài liệu, rồi đặt lại số trang bắt đầu từ 3 cho phần nội dung."
      },
      {
        "label": "D",
        "text": "Chỉ cần chọn Page Color trong Word là có thể đặt lại số trang cho từng phần riêng biệt."
      }
    ],
    "answer": "C",
    "explanation": "Khi muốn phần nội dung chính bắt đầu lại từ trang số 1, cần chia tài liệu thành các phần bằng Section Break , sau đó thiết lập lại số trang cho section chứa nội dung chính. Câu hỏi này ở mức độ vận dụng vì yêu cầu áp dụng đúng thao tác xử lý trong tình huống thực tế."
  },
  {
    "id": 60,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, việc thiết lập Margin có vai trò chính nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Giúp chèn hình ảnh và bảng biểu vào đúng vị trí trong tài liệu."
      },
      {
        "label": "B",
        "text": "Giúp xác định khoảng cách giữa nội dung văn bản và mép trên, dưới, trái, phải của trang giấy."
      },
      {
        "label": "C",
        "text": "Giúp kiểm tra lỗi chính tả và lỗi ngữ pháp trong toàn bộ văn bản."
      },
      {
        "label": "D",
        "text": "Giúp đổi màu nền và kiểu chữ của từng đoạn văn trong tài liệu."
      }
    ],
    "answer": "B",
    "explanation": "Margin là thiết lập lề trang, dùng để xác định khoảng cách giữa nội dung văn bản với các mép của trang giấy. Nhờ đó tài liệu được trình bày rõ ràng, cân đối và phù hợp với yêu cầu in ấn. Câu hỏi này ở mức độ hiểu vì yêu cầu nêu được vai trò của canh lề trang."
  },
  {
    "id": 61,
    "section": "Microsoft Word",
    "prompt": "Muốn thay đổi canh lề trang trong Microsoft Word, người dùng thường thực hiện theo cách nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Vào tab Insert và chọn Page Number để thay đổi khoảng cách lề của trang."
      },
      {
        "label": "B",
        "text": "Vào tab Review và chọn Spelling để thiết lập khoảng cách từ mép giấy đến văn bản."
      },
      {
        "label": "C",
        "text": "Vào tab Layout, chọn Margins rồi chọn kiểu lề có sẵn hoặc thiết lập lề tùy chỉnh."
      },
      {
        "label": "D",
        "text": "Vào tab Home và thay đổi cỡ chữ để nội dung tự động căn đều với mép trang."
      }
    ],
    "answer": "C",
    "explanation": "Để thay đổi lề trang trong Word, người dùng vào tab Layout , chọn Margins , sau đó có thể chọn mẫu lề có sẵn hoặc tự thiết lập bằng Custom Margins . Câu hỏi này thuộc mức độ vận dụng vì yêu cầu áp dụng thao tác đúng trong Word."
  },
  {
    "id": 62,
    "section": "Microsoft Word",
    "prompt": "Khi nào người dùng nên sử dụng thiết lập Custom Margins thay vì chọn một mẫu lề có sẵn trong Microsoft Word?",
    "options": [
      {
        "label": "A",
        "text": "Khi muốn Word tự động sửa lỗi chính tả và định dạng lại toàn bộ văn bản đang soạn."
      },
      {
        "label": "B",
        "text": "Khi muốn chèn thêm đầu trang và chân trang giống nhau cho tất cả các trang tài liệu."
      },
      {
        "label": "C",
        "text": "Khi cần đặt kích thước lề theo yêu cầu riêng của báo cáo, luận văn hoặc tài liệu in ấn."
      },
      {
        "label": "D",
        "text": "Khi muốn đổi màu nền trang giấy và thay đổi kiểu hiển thị của các ký hiệu trong Word."
      }
    ],
    "answer": "C",
    "explanation": "Custom Margins được dùng khi người soạn thảo cần nhập chính xác các thông số lề theo yêu cầu riêng, chẳng hạn như quy định của cơ quan, trường học hoặc nhà xuất bản. Câu hỏi này thuộc mức độ hiểu/vận dụng ."
  },
  {
    "id": 63,
    "section": "Microsoft Word",
    "prompt": "Một sinh viên sử dụng Microsoft Word để soạn báo cáo, do để lề trang quá hẹp nên khi in ra, nội dung văn bản bị sát mép giấy và khó trình bày đẹp. Cách xử lý phù hợp nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Tăng cỡ chữ cho toàn bộ văn bản để các dòng chữ dễ nhìn hơn khi in ra giấy."
      },
      {
        "label": "B",
        "text": "Chèn thêm nhiều dòng trống ở đầu và cuối trang để tạo cảm giác tài liệu thoáng hơn."
      },
      {
        "label": "C",
        "text": "Điều chỉnh lại Margin để tăng khoảng cách giữa nội dung văn bản và mép giấy."
      },
      {
        "label": "D",
        "text": "Đổi kiểu chữ của toàn bộ tài liệu sang phông chữ khác để mép giấy bớt chật chội hơn."
      }
    ],
    "answer": "C",
    "explanation": "Khi nội dung quá sát mép giấy, cần điều chỉnh lại lề trang để tạo khoảng cách hợp lý giữa văn bản và mép giấy, giúp tài liệu dễ đọc và đẹp hơn khi in. Câu hỏi này ở mức độ vận dụng vì yêu cầu chọn cách xử lý phù hợp trong tình huống thực tế."
  },
  {
    "id": 64,
    "section": "Microsoft Word",
    "prompt": "Muốn thay đổi khoảng cách giữa các dòng trong một đoạn văn bản ở Microsoft Word, người dùng thường sử dụng chức năng nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Chọn tab Insert rồi dùng lệnh Page Number để thay đổi khoảng cách dòng."
      },
      {
        "label": "B",
        "text": "Chọn đoạn văn bản, vào nhóm Paragraph và dùng lệnh Line and Paragraph Spacing."
      },
      {
        "label": "C",
        "text": "Chọn tab Review rồi dùng lệnh Spelling để điều chỉnh khoảng cách các dòng."
      },
      {
        "label": "D",
        "text": "Chọn tab View rồi dùng lệnh Zoom để làm cho các dòng trông cách nhau hơn."
      }
    ],
    "answer": "B",
    "explanation": "Để thay đổi khoảng cách giữa các dòng trong Word, người dùng cần chọn đoạn văn bản cần định dạng, sau đó vào nhóm Paragraph và sử dụng lệnh Line and Paragraph Spacing . Câu hỏi này ở mức độ vận dụng vì yêu cầu chọn đúng thao tác thực hiện trong Word."
  },
  {
    "id": 65,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, muốn đoạn văn trong báo cáo có khoảng cách giữa các dòng là 1.5 dòng để văn bản dễ đọc hơn. Cách thực hiện phù hợp nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Chọn đoạn văn rồi vào Page Layout để đổi kích thước giấy thành 1.5 inch."
      },
      {
        "label": "B",
        "text": "Chọn đoạn văn rồi vào Font để tăng cỡ chữ lên 1.5 lần so với ban đầu."
      },
      {
        "label": "C",
        "text": "Chọn đoạn văn rồi dùng Line and Paragraph Spacing và chọn giá trị 1.5."
      },
      {
        "label": "D",
        "text": "Chọn đoạn văn rồi nhấn Enter thêm sau mỗi dòng để tạo khoảng cách thủ công."
      }
    ],
    "answer": "C",
    "explanation": "Khi muốn đoạn văn có khoảng cách dòng là 1.5, người dùng chọn đoạn văn bản, mở lệnh Line and Paragraph Spacing rồi chọn giá trị 1.5 . Câu hỏi thuộc mức độ vận dụng vì yêu cầu áp dụng thao tác cụ thể với một giá trị xác định."
  },
  {
    "id": 66,
    "section": "Microsoft Word",
    "prompt": "Một sinh viên được yêu cầu trình bày báo cáo được soạn bằng Microsoft Word, với giãn dòng đôi (2.0). Trong trường hợp này, thao tác nào là đúng?",
    "options": [
      {
        "label": "A",
        "text": "Chọn đoạn văn và đặt số cột của văn bản thành 2 để tạo cảm giác dòng giãn đôi."
      },
      {
        "label": "B",
        "text": "Chọn đoạn văn, mở Line and Paragraph Spacing rồi chọn mức giãn dòng 2.0."
      },
      {
        "label": "C",
        "text": "Chọn đoạn văn và tăng lề trái, lề phải để các dòng trong đoạn tự giãn ra."
      },
      {
        "label": "D",
        "text": "Chọn đoạn văn và chèn thêm một dòng trống sau mỗi dòng hiện có trong báo cáo."
      }
    ],
    "answer": "B",
    "explanation": "Giãn dòng đôi tương ứng với giá trị 2.0 . Người dùng cần chọn đoạn văn bản, sau đó vào Line and Paragraph Spacing và chọn mức 2.0 . Câu hỏi này ở mức độ vận dụng ."
  },
  {
    "id": 67,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, muốn các dòng chữ trong đoạn văn cách nhau rõ hơn nhưng vẫn muốn việc trình bày được thực hiện đúng kỹ thuật soạn thảo. Cách làm nào sau đây là phù hợp nhất?",
    "options": [
      {
        "label": "A",
        "text": "Nhấn phím Enter nhiều lần giữa các dòng để tạo khoảng cách theo cách thủ công."
      },
      {
        "label": "B",
        "text": "Tăng cỡ chữ của toàn bộ đoạn văn để nhìn các dòng có vẻ cách xa nhau hơn."
      },
      {
        "label": "C",
        "text": "Sử dụng chức năng Line Spacing để đặt khoảng cách dòng theo giá trị phù hợp."
      },
      {
        "label": "D",
        "text": "Chèn thêm các khoảng trắng vào cuối mỗi dòng để kéo giãn bố cục đoạn văn bản."
      }
    ],
    "answer": "C",
    "explanation": "Khi cần các dòng chữ cách nhau hơn, cách đúng là dùng chức năng Line Spacing để thiết lập khoảng cách dòng theo chuẩn soạn thảo. Việc nhấn Enter nhiều lần không phải là cách trình bày đúng. Câu hỏi này ở mức độ hiểu/vận dụng ."
  },
  {
    "id": 68,
    "section": "Microsoft Word",
    "prompt": "Muốn trình bày phần nội dung bài thu hoạch được soạn bằng Microsoft Word, với giãn dòng 1.15 để văn bản gọn nhưng vẫn thoáng. Sinh viên nên làm gì?",
    "options": [
      {
        "label": "A",
        "text": "Chọn đoạn văn rồi dùng chức năng Columns để chia văn bản thành 1.15 cột."
      },
      {
        "label": "B",
        "text": "Chọn đoạn văn rồi vào Margins để đặt khoảng cách mép giấy là 1.15 cm."
      },
      {
        "label": "C",
        "text": "Chọn đoạn văn rồi vào Line and Paragraph Spacing để chọn mức giãn dòng 1.15."
      },
      {
        "label": "D",
        "text": "Chọn đoạn văn rồi tăng khoảng cách giữa các chữ để đoạn văn trông thoáng hơn."
      }
    ],
    "answer": "C",
    "explanation": "Khi được yêu cầu giãn dòng 1.15, học sinh cần chọn phần văn bản cần định dạng, sau đó dùng lệnh Line and Paragraph Spacing và chọn giá trị 1.15 . Câu hỏi này ở mức độ vận dụng vì yêu cầu áp dụng đúng thao tác vào một tình huống cụ thể."
  },
  {
    "id": 69,
    "section": "Microsoft Word",
    "prompt": "Muốn tạo khoảng cách giữa các đoạn văn trong Microsoft Word mà không cần nhấn phím Enter nhiều lần, người dùng nên sử dụng chức năng nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Chức năng Page Number để đánh số tự động cho từng đoạn văn bản."
      },
      {
        "label": "B",
        "text": "Chức năng Paragraph Spacing để thiết lập khoảng cách trước hoặc sau đoạn."
      },
      {
        "label": "C",
        "text": "Chức năng Line Spacing để làm cho các ký tự trong đoạn cách xa nhau hơn."
      },
      {
        "label": "D",
        "text": "Chức năng Margins để tăng khoảng cách giữa nội dung và mép giấy của trang."
      }
    ],
    "answer": "B",
    "explanation": "Paragraph Spacing là chức năng dùng để tạo khoảng cách trước đoạn ( Before ) hoặc sau đoạn ( After ). Câu hỏi này ở mức độ vận dụng vì yêu cầu chọn đúng chức năng trong Word."
  },
  {
    "id": 70,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, muốn các đoạn văn cách nhau rõ hơn, nhưng các dòng trong cùng một đoạn vẫn giữ nguyên. Cách thực hiện phù hợp nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Thay đổi Line Spacing để tăng khoảng cách giữa mọi dòng trong toàn bộ văn bản."
      },
      {
        "label": "B",
        "text": "Nhấn Enter nhiều lần giữa các đoạn để tạo khoảng trống theo cách thủ công."
      },
      {
        "label": "C",
        "text": "Điều chỉnh Paragraph Spacing để tăng khoảng cách giữa các đoạn văn bản."
      },
      {
        "label": "D",
        "text": "Thay đổi Margins để toàn bộ nội dung lùi vào trong so với mép giấy nhiều hơn."
      }
    ],
    "answer": "C",
    "explanation": "Khi chỉ muốn các đoạn cách nhau mà không làm thay đổi khoảng cách giữa các dòng trong cùng một đoạn, cần sử dụng Paragraph Spacing . Câu hỏi này thuộc mức độ hiểu/vận dụng ."
  },
  {
    "id": 71,
    "section": "Microsoft Word",
    "prompt": "Trong một tài liệu Word, Một sinh viên muốn đoạn mở đầu của mỗi mục có khoảng cách 12 pt trước đoạn để trình bày rõ ràng hơn. Thao tác nào là đúng?",
    "options": [
      {
        "label": "A",
        "text": "Đặt Line Spacing là 12 pt để khoảng cách giữa các dòng tăng lên trong đoạn đó."
      },
      {
        "label": "B",
        "text": "Dùng Page Break trước mỗi đoạn để tạo ra khoảng cách lớn hơn trong văn bản."
      },
      {
        "label": "C",
        "text": "Chọn đoạn văn rồi đặt Spacing Before là 12 pt trong hộp thoại Paragraph."
      },
      {
        "label": "D",
        "text": "Tăng khoảng cách lề trên của trang thêm 12 pt để đoạn đầu cách xa phần trên hơn."
      }
    ],
    "answer": "C",
    "explanation": "Spacing Before dùng để tạo khoảng cách phía trước đoạn văn. Khi cần khoảng cách 12 pt trước đoạn, người dùng thiết lập Before = 12 pt . Câu hỏi này thuộc mức độ vận dụng ."
  },
  {
    "id": 72,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, Heading có công dụng chính nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Dùng để chèn hình ảnh và bảng biểu vào tài liệu."
      },
      {
        "label": "B",
        "text": "Dùng để tạo tiêu đề có cấu trúc và phân cấp nội dung văn bản."
      },
      {
        "label": "C",
        "text": "Dùng để kiểm tra lỗi chính tả trong toàn bộ tài liệu."
      },
      {
        "label": "D",
        "text": "Dùng để thiết lập lề trang và khổ giấy khi soạn thảo."
      }
    ],
    "answer": "B",
    "explanation": "Heading là kiểu định dạng tiêu đề dùng để tổ chức và phân cấp nội dung văn bản theo từng mức như chương, mục, tiểu mục. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 73,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, Vì sao nên sử dụng Heading thay vì chỉ định dạng tiêu đề bằng cách in đậm và tăng cỡ chữ?",
    "options": [
      {
        "label": "A",
        "text": "Vì Heading giúp thay đổi nội dung văn bản một cách tự động."
      },
      {
        "label": "B",
        "text": "Vì Heading giúp chèn thêm số trang cho từng tiêu đề."
      },
      {
        "label": "C",
        "text": "Vì Heading giúp tiêu đề thống nhất và hỗ trợ tạo mục lục tự động."
      },
      {
        "label": "D",
        "text": "Vì Heading giúp tăng khoảng cách giữa các đoạn trong tài liệu."
      }
    ],
    "answer": "C",
    "explanation": "Sử dụng Heading giúp tiêu đề được định dạng thống nhất, đồng thời hỗ trợ Word nhận biết cấu trúc tài liệu để tạo mục lục tự động. Câu hỏi này thuộc mức độ hiểu ."
  },
  {
    "id": 74,
    "section": "Microsoft Word",
    "prompt": "Trong một văn bản Word có cấu trúc nhiều cấp, việc dùng Heading 1 , Heading 2 , Heading 3 có ý nghĩa gì?",
    "options": [
      {
        "label": "A",
        "text": "Giúp thay đổi màu chữ theo từng phần của tài liệu."
      },
      {
        "label": "B",
        "text": "Giúp thể hiện mối quan hệ phân cấp giữa các phần nội dung."
      },
      {
        "label": "C",
        "text": "Giúp chia văn bản thành nhiều cột trên cùng một trang."
      },
      {
        "label": "D",
        "text": "Giúp kiểm tra lỗi ngữ pháp của từng đoạn văn bản."
      }
    ],
    "answer": "B",
    "explanation": "Các mức Heading khác nhau giúp biểu thị rõ quan hệ phân cấp giữa các phần nội dung trong tài liệu, làm cho văn bản logic và dễ theo dõi hơn. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 75,
    "section": "Microsoft Word",
    "prompt": "Muốn áp dụng Heading cho một tiêu đề trong Word, người dùng thường thực hiện như thế nào?",
    "options": [
      {
        "label": "A",
        "text": "Chọn tiêu đề rồi vào tab Insert để gán kiểu Heading phù hợp."
      },
      {
        "label": "B",
        "text": "Chọn tiêu đề rồi vào tab Review để đặt cấp độ cho tiêu đề."
      },
      {
        "label": "C",
        "text": "Chọn tiêu đề rồi vào tab Home, sau đó chọn kiểu Heading trong nhóm Styles."
      },
      {
        "label": "D",
        "text": "Chọn tiêu đề rồi vào tab Layout để thiết lập kiểu trình bày của Heading."
      }
    ],
    "answer": "C",
    "explanation": "Để áp dụng Heading , người dùng chọn dòng tiêu đề, vào tab Home và chọn kiểu Heading phù hợp trong nhóm Styles . Câu hỏi này thuộc mức độ vận dụng ."
  },
  {
    "id": 76,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, hạn chế lớn nhất khi không sử dụng Heading trong tài liệu dài là gì?",
    "options": [
      {
        "label": "A",
        "text": "Không thể chèn hình ảnh hoặc bảng biểu vào tài liệu."
      },
      {
        "label": "B",
        "text": "Không thể lưu tài liệu dưới dạng tệp Word."
      },
      {
        "label": "C",
        "text": "Khó tạo mục lục tự động và khó quản lý cấu trúc nội dung."
      },
      {
        "label": "D",
        "text": "Khó thay đổi phông chữ và màu chữ của văn bản."
      }
    ],
    "answer": "C",
    "explanation": "Nếu không dùng Heading , Word khó nhận biết cấu trúc tài liệu, từ đó gây bất tiện khi tạo mục lục tự động và quản lý các phần nội dung. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 77,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, mục lục tự động có công dụng chính nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Dùng để kiểm tra lỗi chính tả và ngữ pháp của toàn bộ tài liệu."
      },
      {
        "label": "B",
        "text": "Dùng để liệt kê các tiêu đề và số trang tương ứng của các phần trong tài liệu."
      },
      {
        "label": "C",
        "text": "Dùng để chèn số trang vào đầu hoặc cuối mỗi trang của văn bản."
      },
      {
        "label": "D",
        "text": "Dùng để thay đổi định dạng chữ của toàn bộ tiêu đề trong tài liệu."
      }
    ],
    "answer": "B",
    "explanation": "Mục lục tự động giúp liệt kê các phần nội dung chính của tài liệu kèm theo số trang tương ứng, từ đó hỗ trợ việc theo dõi và tra cứu nội dung. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 78,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, vì sao nên sử dụng mục lục tự động thay vì gõ mục lục bằng tay trong tài liệu dài?",
    "options": [
      {
        "label": "A",
        "text": "Vì mục lục tự động giúp thay đổi nội dung các tiêu đề trong tài liệu."
      },
      {
        "label": "B",
        "text": "Vì mục lục tự động giúp chèn hình ảnh minh họa vào từng phần văn bản."
      },
      {
        "label": "C",
        "text": "Vì mục lục tự động có thể cập nhật nhanh khi số trang hoặc tiêu đề thay đổi."
      },
      {
        "label": "D",
        "text": "Vì mục lục tự động giúp kiểm tra định dạng đoạn văn trong toàn bộ tài liệu."
      }
    ],
    "answer": "C",
    "explanation": "Ưu điểm lớn của mục lục tự động là có thể cập nhật lại khi tài liệu thay đổi, đặc biệt khi số trang hoặc cấu trúc tiêu đề bị thay đổi trong quá trình soạn thảo. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 79,
    "section": "Microsoft Word",
    "prompt": "Để Word có thể tạo mục lục tự động chính xác, điều kiện quan trọng nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Các đoạn văn trong tài liệu phải được đặt cùng một kiểu giãn dòng."
      },
      {
        "label": "B",
        "text": "Tất cả các trang trong tài liệu phải được đánh số bằng chữ số La Mã."
      },
      {
        "label": "C",
        "text": "Các tiêu đề cần được định dạng bằng các mức Heading phù hợp trong tài liệu."
      },
      {
        "label": "D",
        "text": "Toàn bộ nội dung của tài liệu phải được căn đều hai bên trước khi tạo mục lục."
      }
    ],
    "answer": "C",
    "explanation": "Word tạo mục lục tự động dựa trên các tiêu đề đã được gán Heading như Heading 1 , Heading 2 , Heading 3 . Nếu không dùng Heading , Word sẽ khó nhận diện đúng cấu trúc tài liệu để tạo mục lục. Câu hỏi này thuộc mức độ hiểu ."
  },
  {
    "id": 80,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, muốn chèn mục lục tự động vào tài liệu Word, người dùng thường thực hiện theo cách nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Vào tab Home và chọn Styles để chèn ngay mục lục vào đầu tài liệu."
      },
      {
        "label": "B",
        "text": "Vào tab References, chọn Table of Contents rồi chọn mẫu mục lục phù hợp."
      },
      {
        "label": "C",
        "text": "Vào tab Insert, chọn Page Number để Word tạo mục lục cùng với số trang."
      },
      {
        "label": "D",
        "text": "Vào tab Review, chọn Spelling để kiểm tra rồi tạo mục lục cho văn bản."
      }
    ],
    "answer": "B",
    "explanation": "Để chèn mục lục tự động, người dùng vào tab References , chọn Table of Contents , sau đó chọn một mẫu mục lục phù hợp. Câu hỏi này ở mức độ vận dụng ."
  },
  {
    "id": 81,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, sau khi chỉnh sửa nội dung làm thay đổi số trang của tài liệu, muốn mục lục hiển thị đúng lại, người dùng nên làm gì?",
    "options": [
      {
        "label": "A",
        "text": "Xóa toàn bộ mục lục cũ rồi nhập lại thủ công từng mục và từng số trang."
      },
      {
        "label": "B",
        "text": "Đổi lại phông chữ của các tiêu đề để Word tự nhận diện và sửa mục lục mới."
      },
      {
        "label": "C",
        "text": "Chọn mục lục và sử dụng lệnh Update Table để cập nhật lại nội dung mục lục."
      },
      {
        "label": "D",
        "text": "Thiết lập lại lề trang và giãn dòng để các số trang tự động trở về đúng vị trí."
      }
    ],
    "answer": "C",
    "explanation": "Khi số trang hoặc tiêu đề thay đổi, người dùng chỉ cần chọn mục lục và dùng lệnh Update Table để cập nhật lại mục lục tự động. Câu hỏi này thuộc mức độ vận dụng ."
  },
  {
    "id": 82,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, Font được hiểu là gì?",
    "options": [
      {
        "label": "A",
        "text": "Là chức năng dùng để canh lề và điều chỉnh khổ giấy của tài liệu."
      },
      {
        "label": "B",
        "text": "Là kiểu chữ dùng để hiển thị nội dung văn bản trong tài liệu Word."
      },
      {
        "label": "C",
        "text": "Là công cụ dùng để chèn hình ảnh và bảng biểu vào văn bản."
      },
      {
        "label": "D",
        "text": "Là chức năng dùng để đánh số trang tự động cho toàn bộ tài liệu."
      }
    ],
    "answer": "B",
    "explanation": "Trong Microsoft Word, Font là kiểu chữ được sử dụng để hiển thị văn bản, ví dụ như Times New Roman, Arial hoặc Calibri. Câu hỏi này ở mức độ nhớ vì yêu cầu nhận biết khái niệm cơ bản."
  },
  {
    "id": 83,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, việc thay đổi Font có ý nghĩa chính nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Giúp thay đổi khoảng cách giữa nội dung và mép giấy của trang."
      },
      {
        "label": "B",
        "text": "Giúp chèn thêm số trang vào đầu và cuối mỗi trang của tài liệu."
      },
      {
        "label": "C",
        "text": "Giúp thay đổi kiểu dáng chữ để văn bản phù hợp với mục đích trình bày."
      },
      {
        "label": "D",
        "text": "Giúp Word tự động kiểm tra lỗi chính tả trong toàn bộ tài liệu."
      }
    ],
    "answer": "C",
    "explanation": "Thay đổi Font trong Microsoft Word giúp văn bản có kiểu chữ phù hợp hơn với yêu cầu trình bày, tính thẩm mỹ hoặc quy định định dạng. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 84,
    "section": "Microsoft Word",
    "prompt": "Muốn thay đổi Font cho một đoạn văn bản trong Microsoft Word, người dùng thường thực hiện như thế nào?",
    "options": [
      {
        "label": "A",
        "text": "Chọn đoạn văn bản rồi vào tab Insert để chọn kiểu chữ cần dùng."
      },
      {
        "label": "B",
        "text": "Chọn đoạn văn bản rồi vào tab References để đặt lại định dạng chữ."
      },
      {
        "label": "C",
        "text": "Chọn đoạn văn bản rồi vào tab Home, sau đó chọn Font trong nhóm Font."
      },
      {
        "label": "D",
        "text": "Chọn đoạn văn bản rồi vào tab Review để thay đổi kiểu chữ hiển thị."
      }
    ],
    "answer": "C",
    "explanation": "Để thay đổi Font trong Microsoft Word, người dùng chọn phần văn bản cần định dạng, vào tab Home và chọn kiểu chữ trong nhóm Font . Câu hỏi này ở mức độ vận dụng ."
  },
  {
    "id": 85,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, khi một văn bản được yêu cầu trình bày bằng Times New Roman , cỡ chữ 13 hoặc 14, thao tác nào sau đây là phù hợp?",
    "options": [
      {
        "label": "A",
        "text": "Vào tab Layout để đặt lại lề trang rồi Word sẽ tự đổi đúng kiểu chữ yêu cầu."
      },
      {
        "label": "B",
        "text": "Chọn văn bản, vào tab Home, chọn Font là Times New Roman và đặt cỡ chữ phù hợp."
      },
      {
        "label": "C",
        "text": "Vào tab Insert để chèn kiểu chữ Times New Roman vào trước đoạn văn bản cần sửa."
      },
      {
        "label": "D",
        "text": "Vào tab View để thay đổi chế độ hiển thị rồi chọn cỡ chữ 13 hoặc 14 cho tài liệu."
      }
    ],
    "answer": "B",
    "explanation": "Khi có yêu cầu cụ thể về kiểu chữ và cỡ chữ trong Microsoft Word, người dùng cần chọn văn bản rồi thiết lập đúng Font và Font Size trong tab Home . Câu hỏi này ở mức độ vận dụng ."
  },
  {
    "id": 86,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, nếu một tài liệu sử dụng quá nhiều Font khác nhau trong cùng một văn bản, hạn chế dễ thấy nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Làm cho tài liệu không thể chèn thêm bảng biểu hoặc hình ảnh minh họa."
      },
      {
        "label": "B",
        "text": "Làm cho Word không thể lưu tài liệu dưới dạng tệp văn bản thông thường."
      },
      {
        "label": "C",
        "text": "Làm cho tài liệu thiếu tính thống nhất và giảm sự rõ ràng trong trình bày."
      },
      {
        "label": "D",
        "text": "Làm cho toàn bộ số trang trong tài liệu tự động bị xóa khỏi phần chân trang."
      }
    ],
    "answer": "C",
    "explanation": "Việc sử dụng quá nhiều Font khác nhau trong Microsoft Word thường làm tài liệu mất tính thống nhất, gây rối mắt và giảm chất lượng trình bày. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 87,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, Tab Stop có công dụng chính nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Dùng để chèn số trang tự động vào đầu hoặc cuối mỗi trang của tài liệu."
      },
      {
        "label": "B",
        "text": "Dùng để xác định vị trí dừng của điểm chèn khi nhấn phím Tab trong văn bản."
      },
      {
        "label": "C",
        "text": "Dùng để thay đổi hướng giấy từ dọc sang ngang trong toàn bộ tài liệu."
      },
      {
        "label": "D",
        "text": "Dùng để kiểm tra lỗi chính tả và ngữ pháp của các đoạn văn bản Word."
      }
    ],
    "answer": "B",
    "explanation": "Trong Microsoft Word, Tab Stop dùng để xác định vị trí mà con trỏ sẽ di chuyển đến khi người dùng nhấn phím Tab . Nhờ đó, văn bản có thể được căn chỉnh theo cột hoặc theo vị trí mong muốn một cách chính xác hơn. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 88,
    "section": "Microsoft Word",
    "prompt": "Vì sao trong Microsoft Word nên sử dụng Tab Stop thay vì nhấn nhiều phím cách để căn chỉnh văn bản?",
    "options": [
      {
        "label": "A",
        "text": "Vì Tab Stop giúp đổi màu chữ và kiểu chữ của từng phần văn bản tự động."
      },
      {
        "label": "B",
        "text": "Vì Tab Stop giúp kiểm tra lỗi chính tả nhanh hơn trong khi soạn thảo."
      },
      {
        "label": "C",
        "text": "Vì Tab Stop giúp căn chỉnh nội dung đều, thẳng hàng và ổn định hơn."
      },
      {
        "label": "D",
        "text": "Vì Tab Stop giúp chèn hình ảnh và bảng biểu vào các vị trí cố định."
      }
    ],
    "answer": "C",
    "explanation": "Trong Microsoft Word, nếu dùng nhiều phím cách để căn chỉnh thì văn bản dễ bị lệch khi thay đổi nội dung hoặc định dạng. Tab Stop giúp căn chỉnh nội dung chính xác, đồng đều và chuyên nghiệp hơn. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 89,
    "section": "Microsoft Word",
    "prompt": "Muốn thiết lập Tab Stop cho đoạn văn bản trong Microsoft Word, người dùng thường thực hiện như thế nào?",
    "options": [
      {
        "label": "A",
        "text": "Vào tab Insert để chèn vị trí dừng Tab vào giữa các dòng của văn bản."
      },
      {
        "label": "B",
        "text": "Vào tab Review để chọn kiểu Tab phù hợp cho từng đoạn văn bản."
      },
      {
        "label": "C",
        "text": "Chọn đoạn văn bản, mở hộp thoại Paragraph hoặc dùng thước ngang để đặt Tab Stop."
      },
      {
        "label": "D",
        "text": "Vào tab References để tạo các mốc dừng Tab cho phần mục lục của tài liệu."
      }
    ],
    "answer": "C",
    "explanation": "Trong Microsoft Word, người dùng có thể thiết lập Tab Stop bằng cách chọn đoạn văn bản rồi đặt trên thước ngang, hoặc mở hộp thoại liên quan để nhập vị trí tab cụ thể. Câu hỏi này ở mức độ vận dụng ."
  },
  {
    "id": 90,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, khi cần trình bày danh sách gồm tên ở bên trái và số liệu ở bên phải thẳng hàng nhau, cách làm phù hợp nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Nhấn nhiều phím cách giữa tên và số liệu để các dòng trông có vẻ thẳng hàng."
      },
      {
        "label": "B",
        "text": "Dùng chức năng Line Spacing để tạo khoảng cách lớn hơn giữa các phần của dòng."
      },
      {
        "label": "C",
        "text": "Thiết lập Tab Stop rồi nhấn phím Tab để căn nội dung theo vị trí đã đặt."
      },
      {
        "label": "D",
        "text": "Tăng lề trái và lề phải của đoạn văn để nội dung tự động chia đều trong dòng."
      }
    ],
    "answer": "C",
    "explanation": "Khi cần căn thẳng hàng các nội dung trên cùng một dòng, như tên và số liệu, nên dùng Tab Stop . Sau khi đặt vị trí tab phù hợp, người dùng chỉ cần nhấn phím Tab để đưa nội dung về đúng cột mong muốn. Câu hỏi này ở mức độ vận dụng ."
  },
  {
    "id": 91,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, hạn chế lớn của việc căn chỉnh văn bản bằng nhiều dấu cách thay cho Tab Stop là gì?",
    "options": [
      {
        "label": "A",
        "text": "Làm cho văn bản không thể lưu lại dưới dạng tệp Word trong máy tính."
      },
      {
        "label": "B",
        "text": "Làm cho Word không cho phép thay đổi phông chữ của đoạn văn bản đó."
      },
      {
        "label": "C",
        "text": "Làm cho nội dung dễ bị lệch cột và mất tính ổn định khi chỉnh sửa văn bản."
      },
      {
        "label": "D",
        "text": "Làm cho chức năng đánh số trang tự động bị vô hiệu hóa trong toàn bộ tài liệu."
      }
    ],
    "answer": "C",
    "explanation": "Nếu dùng nhiều dấu cách để căn chỉnh, văn bản dễ bị xô lệch khi thay đổi nội dung, kiểu chữ hoặc căn lề. Tab Stop giúp khắc phục vấn đề này bằng cách tạo các mốc căn chỉnh cố định. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 92,
    "section": "Microsoft Word",
    "prompt": "Trong Microsoft Word, danh mục hình và danh mục bảng có công dụng chính nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Dùng để thay đổi kích thước của tất cả hình ảnh và bảng trong tài liệu."
      },
      {
        "label": "B",
        "text": "Dùng để liệt kê các hình và bảng kèm số thứ tự, tiêu đề và số trang tương ứng."
      },
      {
        "label": "C",
        "text": "Dùng để kiểm tra lỗi chính tả trong các chú thích của hình và bảng."
      },
      {
        "label": "D",
        "text": "Dùng để chèn tự động thêm hình ảnh và bảng biểu vào cuối tài liệu."
      }
    ],
    "answer": "B",
    "explanation": "Trong Microsoft Word, danh mục hình và danh mục bảng giúp liệt kê các hình, bảng đã chèn trong tài liệu kèm theo số thứ tự, tiêu đề và số trang tương ứng. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 93,
    "section": "Microsoft Word",
    "prompt": "Vì sao trong Microsoft Word nên tạo danh mục hình và danh mục bảng cho một tài liệu dài?",
    "options": [
      {
        "label": "A",
        "text": "Vì danh mục giúp thay đổi màu sắc và kiểu trình bày của tất cả hình, bảng."
      },
      {
        "label": "B",
        "text": "Vì danh mục giúp chèn thêm chú thích tự động cho mọi đoạn văn trong tài liệu."
      },
      {
        "label": "C",
        "text": "Vì danh mục giúp người đọc tra cứu vị trí các hình và bảng trong tài liệu thuận tiện hơn."
      },
      {
        "label": "D",
        "text": "Vì danh mục giúp chuyển toàn bộ hình ảnh thành bảng biểu và ngược lại."
      }
    ],
    "answer": "C",
    "explanation": "Danh mục hình và danh mục bảng giúp người đọc dễ tìm kiếm, tra cứu và theo dõi các đối tượng minh họa trong tài liệu, đặc biệt đối với báo cáo hoặc luận văn dài. Câu hỏi này ở mức độ hiểu ."
  },
  {
    "id": 94,
    "section": "Microsoft Word",
    "prompt": "Để Microsoft Word có thể tạo danh mục hình hoặc danh mục bảng tự động, điều kiện quan trọng nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Mọi hình ảnh và bảng phải được đặt cùng một kích thước trong toàn bộ tài liệu."
      },
      {
        "label": "B",
        "text": "Các hình và bảng cần được gắn chú thích bằng chức năng Caption trước khi tạo danh mục."
      },
      {
        "label": "C",
        "text": "Toàn bộ hình và bảng phải được chèn vào cùng một trang của tài liệu Word."
      },
      {
        "label": "D",
        "text": "Mọi đoạn văn xung quanh hình và bảng phải được định dạng cùng một kiểu Heading."
      }
    ],
    "answer": "B",
    "explanation": "Trong Microsoft Word, danh mục hình và danh mục bảng được tạo tự động dựa trên các chú thích ( Caption ) đã gắn cho hình hoặc bảng. Câu hỏi này thuộc mức độ hiểu ."
  },
  {
    "id": 95,
    "section": "Microsoft Word",
    "prompt": "Muốn tạo danh mục hình trong Microsoft Word, người dùng thường thực hiện theo cách nào sau đây?",
    "options": [
      {
        "label": "A",
        "text": "Vào tab Home, chọn Styles rồi chèn danh mục hình vào vị trí mong muốn."
      },
      {
        "label": "B",
        "text": "Vào tab Insert, chọn Picture rồi Word tự tạo danh mục hình cho toàn bộ tài liệu."
      },
      {
        "label": "C",
        "text": "Vào tab References, chọn Insert Table of Figures rồi chọn nhãn Figure phù hợp."
      },
      {
        "label": "D",
        "text": "Vào tab Layout, chọn Margins để Word hiển thị toàn bộ hình ảnh theo từng trang."
      }
    ],
    "answer": "C",
    "explanation": "Để tạo danh mục hình trong Microsoft Word, người dùng vào tab References , chọn Insert Table of Figures , sau đó chọn nhãn phù hợp như Figure . Câu hỏi này ở mức độ vận dụng ."
  },
  {
    "id": 96,
    "section": "Microsoft Word",
    "prompt": "Sau khi thêm một bảng mới và cập nhật lại số thứ tự, người dùng muốn danh mục bảng trong Microsoft Word hiển thị chính xác. Cách xử lý phù hợp nhất là gì?",
    "options": [
      {
        "label": "A",
        "text": "Xóa toàn bộ danh mục bảng cũ rồi gõ lại bằng tay từng mục và từng số trang."
      },
      {
        "label": "B",
        "text": "Chỉnh lại cỡ chữ của tiêu đề bảng để Word tự nhận biết và sửa danh mục mới."
      },
      {
        "label": "C",
        "text": "Chọn danh mục bảng rồi sử dụng lệnh Update Field hoặc Update Table để cập nhật."
      },
      {
        "label": "D",
        "text": "Đổi kiểu căn lề của toàn bộ bảng để số trang trong danh mục tự động điều chỉnh."
      }
    ],
    "answer": "C",
    "explanation": "Khi có thay đổi về bảng, số thứ tự hoặc số trang, người dùng chỉ cần chọn danh mục bảng và dùng lệnh Update Field hoặc Update Table để cập nhật lại. Câu hỏi này ở mức độ vận dụng ."
  },
  {
    "id": 97,
    "section": "LaTeX",
    "prompt": "Phát biểu nào sau đây phản ánh đúng nhất triết lý soạn thảo của L TEX?",
    "options": [
      {
        "label": "A",
        "text": "Người soạn thảo trực tiếp điều chỉnh hình thức trình bày trong khi gõ nội dung."
      },
      {
        "label": "B",
        "text": "Người soạn thảo phải định dạng thủ công từng trang trước khi biên dịch."
      },
      {
        "label": "C",
        "text": "Hình thức trình bày được cố định và không thể thay đổi sau khi tạo file .tex ."
      },
      {
        "label": "D",
        "text": "Người soạn thảo mô tả nội dung và cấu trúc, hệ thống tự động xử lý việc trình bày."
      }
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là D."
  },
  {
    "id": 98,
    "section": "LaTeX",
    "prompt": "Trong cách tiếp cận hệ thống của L TEX, bước compile giữ vai trò nào trong chu trình source → compile → output ?",
    "options": [
      {
        "label": "A",
        "text": "Nhập nội dung văn bản và các biểu thức toán học cho tài liệu."
      },
      {
        "label": "B",
        "text": "Quản lý và lưu trữ các tệp hình ảnh, bảng biểu của tài liệu."
      },
      {
        "label": "C",
        "text": "Xử lý mã nguồn .tex để tạo tài liệu hoàn chỉnh theo cấu trúc đã mô tả."
      },
      {
        "label": "D",
        "text": "Điều chỉnh trực tiếp bố cục và định dạng trình bày của tài liệu."
      }
    ],
    "answer": "C",
    "explanation": "Trong mô hình làm việc source → compile → output của L TEX, bước compile có nhiệm vụ đọc và xử lý mã nguồn .tex , thực hiện các thao tác như phân tích cấu trúc, đánh số tự động và cập nhật tham chiếu, từ đó sinh ra tài liệu hoàn chỉnh ở dạng đầu ra (thường là file PDF)"
  },
  {
    "id": 99,
    "section": "LaTeX",
    "prompt": "Trong cách tiếp cận hệ thống của L TEX, thành phần source giữ vai trò nào trong chu trình source → compile → output ?",
    "options": [
      {
        "label": "A",
        "text": "Là bản trình bày cuối cùng dùng để đọc và in ấn."
      },
      {
        "label": "B",
        "text": "Là tập hợp các kết quả tạm thời sinh ra trong quá trình biên dịch."
      },
      {
        "label": "C",
        "text": "Là mã nguồn mô tả nội dung, cấu trúc và các chỉ dẫn trình bày của tài liệu."
      },
      {
        "label": "D",
        "text": "Là khuôn mẫu định dạng cố định quyết định hình thức của tài liệu."
      }
    ],
    "answer": "C",
    "explanation": "Trong cách tiếp cận hệ thống của L TEX, source là điểm khởi đầu của toàn bộ quá trình xử lý tài liệu. Thành phần này thường là các file .tex , chứa nội dung văn bản, cấu trúc logic và các chỉ dẫn trình bày. Hệ thống L TEX sử dụng source làm đầu vào cho quá trình biên dịch, từ đó sinh ra tài liệu đầu ra. Do đó, source không phải là sản phẩm cuối cùng, cũng không phải file trung gian hay khuôn mẫu định dạng."
  },
  {
    "id": 100,
    "section": "LaTeX",
    "prompt": "Trong cách tiếp cận hệ thống của L TEX, thành phần output có ý nghĩa gì trong chu trình source → compile → output ?",
    "options": [
      {
        "label": "A",
        "text": "Là tập hợp nội dung và cấu trúc được mô tả trong các file .tex ."
      },
      {
        "label": "B",
        "text": "Là giai đoạn xử lý và phân tích mã nguồn trong hệ thống L TEX."
      },
      {
        "label": "C",
        "text": "Là các tệp hỗ trợ dùng để lưu thông tin đánh số và tham chiếu."
      },
      {
        "label": "D",
        "text": "Là tài liệu hoàn chỉnh được tạo ra sau quá trình biên dịch."
      }
    ],
    "answer": "D",
    "explanation": "Trong mô hình xử lý tài liệu của L TEX, output là kết quả cuối cùng của toàn bộ chu trình source → compile → output . Thành phần này thể hiện tài liệu đã được xử lý đầy đủ về cấu trúc, đánh số và trình bày, thường được xuất ra dưới dạng file PDF để phục vụ việc đọc, in ấn hoặc phát hành. Vì vậy, output không phải là mã nguồn, quá trình xử lý hay file trung gian."
  },
  {
    "id": 101,
    "section": "LaTeX",
    "prompt": "Trong hệ thống L TEX, phát biểu nào sau đây phân biệt đúng vai trò của Engine so với Package ?",
    "options": [
      {
        "label": "A",
        "text": "Engine là gói mở rộng dùng để bổ sung các chức năng trình bày cho tài liệu."
      },
      {
        "label": "B",
        "text": "Engine là tập hợp các lệnh hỗ trợ xử lý công thức, hình ảnh và bố cục."
      },
      {
        "label": "C",
        "text": "Engine là bộ máy xử lý mã nguồn .tex , còn package chỉ mở rộng chức năng cho Engine ."
      },
      {
        "label": "D",
        "text": "Engine và Package đều là các thư viện có thể nạp hoặc bỏ tùy theo nhu cầu sử dụng."
      }
    ],
    "answer": "C",
    "explanation": "Trong hệ thống L TEX, engine là thành phần cốt lõi chịu trách nhiệm đọc và xử lý mã nguồn .tex , từ đó sinh ra tài liệu đầu ra. Các engine như pdfLaTeX , XeLaTeX hay LuaLaTeX quyết định cách xử lý font, ký tự và quá trình biên dịch. Ngược lại, package chỉ đóng vai trò mở rộng hoặc bổ sung chức năng cho engine, không thể thay thế vai trò xử lý trung tâm của engine. Vì vậy, engine không phải là gói mở rộng mà là bộ máy nền tảng của hệ thống L TEX."
  },
  {
    "id": 102,
    "section": "LaTeX",
    "prompt": "Trong hệ thống L TEX, phát biểu nào sau đây mô tả đúng vai trò của Package ?",
    "options": [
      {
        "label": "A",
        "text": "Package là bộ máy xử lý mã nguồn .tex và sinh ra tài liệu đầu ra."
      },
      {
        "label": "B",
        "text": "Package quyết định cấu trúc tổng thể và cách đánh số của tài liệu."
      },
      {
        "label": "C",
        "text": "Package là gói mở rộng dùng để bổ sung chức năng cho hệ thống L TEX."
      },
      {
        "label": "D",
        "text": "Package là thành phần bắt buộc phải có để biên dịch mọi tài liệu L TEX."
      }
    ],
    "answer": "C",
    "explanation": "Trong hệ thống L TEX, package là các gói mở rộng được sử dụng để bổ sung những chức năng mà hệ thống mặc định chưa cung cấp, chẳng hạn như hỗ trợ công thức, chèn hình ảnh, điều chỉnh bố cục hoặc tạo môi trường mới. Package hoạt động trên nền tảng của engine và không thay thế vai trò xử lý trung tâm của engine. Ngoài ra, không phải mọi tài liệu L TEX đều cần đến package , mà chỉ sử dụng khi có nhu cầu cụ thể."
  },
  {
    "id": 103,
    "section": "LaTeX",
    "prompt": "Trong hệ thống L TEX, phát biểu nào sau đây mô tả đúng vai trò của document class ?",
    "options": [
      {
        "label": "A",
        "text": "Document class là bộ máy xử lý mã nguồn và sinh ra tài liệu đầu ra."
      },
      {
        "label": "B",
        "text": "Document class là gói mở rộng dùng để bổ sung các chức năng trình bày."
      },
      {
        "label": "C",
        "text": "Document class xác định loại tài liệu, cấu trúc cấp cao và cách đánh số."
      },
      {
        "label": "D",
        "text": "Document class là tập hợp các file trung gian phục vụ quá trình biên dịch."
      }
    ],
    "answer": "C",
    "explanation": "Trong hệ thống L TEX, document class đóng vai trò là khung xương của tài liệu, xác định loại tài liệu (như article , report , book ), cấu trúc cấp cao (chương, mục) và cách đánh số tương ứng. Document class không trực tiếp xử lý mã nguồn như engine và cũng không phải là gói mở rộng như package , mà là thành phần nền tảng quyết định hình thức tổ chức tổng thể của tài liệu."
  },
  {
    "id": 104,
    "section": "LaTeX",
    "prompt": "Trong hệ thống L TEX, phát biểu nào sau đây mô tả đúng đặc điểm của Document class article ?",
    "options": [
      {
        "label": "A",
        "text": "Article hỗ trợ cấu trúc chương và phù hợp cho tài liệu nhiều chương."
      },
      {
        "label": "B",
        "text": "Article có cấp cấu trúc cao nhất là \\section ."
      },
      {
        "label": "C",
        "text": "Article không hỗ trợ lệnh \\chapter trong cấu trúc tài liệu."
      },
      {
        "label": "D",
        "text": "Article được thiết kế chuyên biệt cho giáo trình và luận văn dài."
      }
    ],
    "answer": "C",
    "explanation": "Trong L TEX, article là lớp tài liệu dùng cho các văn bản ngắn như bài báo, bài tập hoặc tiểu luận. Đặc điểm quan trọng của article là không hỗ trợ lệnh \\chapter , do đó cấp cấu trúc cao nhất trong tài liệu là \\section . Vì vậy, article không phù hợp cho các tài liệu nhiều chương như đồ án, luận văn hay giáo trình."
  },
  {
    "id": 105,
    "section": "LaTeX",
    "prompt": "Trong hệ thống L TEX, phát biểu nào sau đây mô tả đúng đặc điểm của Document class report ?",
    "options": [
      {
        "label": "A",
        "text": "Report không hỗ trợ lệnh \\chapter trong tài liệu."
      },
      {
        "label": "B",
        "text": "Report chỉ phù hợp cho các bài báo khoa học ngắn."
      },
      {
        "label": "C",
        "text": "Report hỗ trợ cấu trúc chương và phù hợp cho các báo cáo hoặc đồ án."
      },
      {
        "label": "D",
        "text": "Report được thiết kế chuyên biệt cho tài liệu in hai mặt."
      }
    ],
    "answer": "C",
    "explanation": "Trong L TEX, report là lớp tài liệu được sử dụng cho các báo cáo dài, đồ án môn học hoặc khóa luận. Đặc điểm quan trọng của report là hỗ trợ lệnh \\chapter , cho phép tổ chức nội dung theo chương và mục một cách rõ ràng. Tuy nhiên, report không được thiết kế chuyên biệt cho việc in hai mặt như book ."
  },
  {
    "id": 106,
    "section": "LaTeX",
    "prompt": "Trong hệ thống L TEX, phát biểu nào sau đây mô tả đúng đặc điểm của Document class book ?",
    "options": [
      {
        "label": "A",
        "text": "Book không hỗ trợ cấu trúc chương trong tài liệu."
      },
      {
        "label": "B",
        "text": "Book chỉ phù hợp cho các tài liệu ngắn và đơn giản."
      },
      {
        "label": "C",
        "text": "Book được sử dụng chủ yếu cho các báo cáo ngắn một chương."
      },
      {
        "label": "D",
        "text": "Book hỗ trợ cấu trúc chương đầy đủ và phù hợp cho tài liệu dài như giáo trình."
      }
    ],
    "answer": "D",
    "explanation": "Trong L TEX, book là lớp tài liệu có cấu trúc đầy đủ nhất, được thiết kế cho các tài liệu dài như giáo trình, sách hoặc luận văn. Book hỗ trợ lệnh \\chapter và thường đi kèm các tùy chọn như in hai mặt, chia chương rõ ràng và tổ chức tài liệu theo chuẩn xuất bản. Vì vậy, book là lựa chọn phù hợp cho các tài liệu học thuật dài và phức tạp."
  },
  {
    "id": 107,
    "section": "LaTeX",
    "prompt": "Trong L TEX, để mở rộng khả năng soạn thảo công thức toán học so với hệ thống mặc định, gói nào sau đây thường được sử dụng?",
    "options": [
      {
        "label": "A",
        "text": "graphicx ."
      },
      {
        "label": "B",
        "text": "hyperref ."
      },
      {
        "label": "C",
        "text": "amsmath ."
      },
      {
        "label": "D",
        "text": "fancyhdr ."
      }
    ],
    "answer": "C",
    "explanation": "Gói amsmath do Hiệp hội Toán học Hoa Kỳ (AMS) phát triển, cung cấp nhiều môi trường và lệnh hỗ trợ soạn thảo công thức toán học như align , gather , cases . Các gói còn lại phục vụ cho hình ảnh, liên kết hoặc header–footer, không chuyên cho toán học."
  },
  {
    "id": 108,
    "section": "LaTeX",
    "prompt": "Trong L TEX, để soạn thảo tài liệu tiếng Việt với bảng mã Unicode, gói nào sau đây thường được sử dụng?",
    "options": [
      {
        "label": "A",
        "text": "inputenc ."
      },
      {
        "label": "B",
        "text": "babel ."
      },
      {
        "label": "C",
        "text": "vntex ."
      },
      {
        "label": "D",
        "text": "amsfonts ."
      }
    ],
    "answer": "C",
    "explanation": "Gói vntex cung cấp các thiết lập cần thiết để soạn thảo tài liệu tiếng Việt trong L TEX, bao gồm font và bảng mã phù hợp. Các gói như inputenc hoặc babel chỉ hỗ trợ một phần việc mã hóa hoặc ngôn ngữ, không chuyên biệt cho tiếng Việt."
  },
  {
    "id": 109,
    "section": "LaTeX",
    "prompt": "Trong L TEX, để chèn và điều chỉnh hình ảnh trong tài liệu, gói nào sau đây thường được sử dụng?",
    "options": [
      {
        "label": "A",
        "text": "amsmath ."
      },
      {
        "label": "B",
        "text": "geometry ."
      },
      {
        "label": "C",
        "text": "graphicx ."
      },
      {
        "label": "D",
        "text": "fancyhdr ."
      }
    ],
    "answer": "C",
    "explanation": "Gói graphicx cung cấp các lệnh như \\includegraphics để chèn và điều chỉnh kích thước, tỉ lệ của hình ảnh. Các gói còn lại không phục vụ trực tiếp cho việc chèn hình."
  },
  {
    "id": 110,
    "section": "LaTeX",
    "prompt": "Gói nào sau đây trong L TEX được sử dụng để tạo liên kết trong mục lục, tham chiếu và URL?",
    "options": [
      {
        "label": "A",
        "text": "graphicx ."
      },
      {
        "label": "B",
        "text": "geometry ."
      },
      {
        "label": "C",
        "text": "amsfonts ."
      },
      {
        "label": "D",
        "text": "hyperref ."
      }
    ],
    "answer": "D",
    "explanation": "Gói hyperref được dùng để tạo các liên kết nội bộ và bên ngoài trong tài liệu L TEX, bao gồm mục lục, tham chiếu chéo và địa chỉ URL. Gói này thường được đặt ở cuối phần preamble để tránh xung đột."
  },
  {
    "id": 111,
    "section": "LaTeX",
    "prompt": "Trong L TEX, để thiết lập kích thước trang và lề trang một cách linh hoạt, gói nào sau đây thường được sử dụng?",
    "options": [
      {
        "label": "A",
        "text": "fancyhdr ."
      },
      {
        "label": "B",
        "text": "hyperref ."
      },
      {
        "label": "C",
        "text": "geometry ."
      },
      {
        "label": "D",
        "text": "tabularx ."
      }
    ],
    "answer": "C",
    "explanation": "Gói geometry cho phép cấu hình kích thước giấy và các thông số lề trang như trên, dưới, trái, phải. Các gói khác không chuyên cho việc điều chỉnh bố cục trang."
  },
  {
    "id": 112,
    "section": "LaTeX",
    "prompt": "Trong L TEX, để tạo bảng có độ rộng tự động giãn theo chiều ngang trang, gói nào sau đây thường được sử dụng?",
    "options": [
      {
        "label": "A",
        "text": "array ."
      },
      {
        "label": "B",
        "text": "booktabs ."
      },
      {
        "label": "C",
        "text": "tabularx ."
      },
      {
        "label": "D",
        "text": "longtable ."
      }
    ],
    "answer": "C",
    "explanation": "Gói tabularx cho phép tạo bảng với tổng chiều rộng xác định, trong đó các cột có thể tự động giãn để lấp đầy chiều ngang trang. Gói booktabs tập trung vào đường kẻ bảng, longtable dùng cho bảng dài nhiều trang, còn array chỉ mở rộng cú pháp cột cơ bản."
  },
  {
    "id": 113,
    "section": "LaTeX",
    "prompt": "Trong hệ thống L TEX, thứ bậc các lệnh cấu trúc nào sau đây là đúng?",
    "options": [
      {
        "label": "A",
        "text": "\\section > \\chapter > \\subsection ."
      },
      {
        "label": "B",
        "text": "\\subsection > \\section > \\chapter ."
      },
      {
        "label": "C",
        "text": "\\chapter > \\section > \\subsection ."
      },
      {
        "label": "D",
        "text": "\\chapter > \\subsection > \\section ."
      }
    ],
    "answer": "C",
    "explanation": "Trong L TEX, các lệnh cấu trúc được tổ chức theo thứ bậc từ lớn đến nhỏ. Lệnh \\chapter dùng để chia nội dung lớn, \\section chia các chủ đề trong chương, và \\subsection dùng để chia nhỏ hơn nữa. Do đó, thứ bậc đúng là \\chapter > \\section > \\subsection ."
  },
  {
    "id": 114,
    "section": "LaTeX",
    "prompt": "Cấu trúc nào sau đây không tuân thủ đúng thứ bậc lệnh trong L TEX?",
    "options": [
      {
        "label": "A",
        "text": "\\chapter{...} \\section{...} \\subsection{...} ."
      },
      {
        "label": "B",
        "text": "\\section{...} \\subsection{...} ."
      },
      {
        "label": "C",
        "text": "\\subsection{...} \\section{...} ."
      },
      {
        "label": "D",
        "text": "\\chapter{...} \\section{...} ."
      }
    ],
    "answer": "C",
    "explanation": "Trong L TEX, các lệnh cấu trúc phải tuân theo thứ bậc từ cao xuống thấp. Lệnh \\subsection chỉ được sử dụng sau khi đã có \\section . Cấu trúc sử dụng \\subsection trước \\section là sai quy tắc thứ bậc."
  },
  {
    "id": 115,
    "section": "LaTeX",
    "prompt": "Phát biểu nào sau đây phản ánh đúng quy tắc sử dụng lệnh \\subsection trong L TEX?",
    "options": [
      {
        "label": "A",
        "text": "Có thể dùng \\subsection ở bất kỳ vị trí nào trong tài liệu ."
      },
      {
        "label": "B",
        "text": "\\subsection có thể dùng trực tiếp sau \\chapter ."
      },
      {
        "label": "C",
        "text": "Không sử dụng \\subsection khi chưa có \\section ."
      },
      {
        "label": "D",
        "text": "\\subsection có thể thay thế cho \\section ."
      }
    ],
    "answer": "C",
    "explanation": "Theo quy tắc tổ chức cấu trúc trong L TEX, các lệnh chia mục phải tuân theo thứ bậc logic. Lệnh \\subsection chỉ được sử dụng để chia nhỏ nội dung bên trong một \\section . Do đó, không được sử dụng \\subsection khi chưa có \\section ."
  },
  {
    "id": 116,
    "section": "LaTeX",
    "prompt": "Trong kiến trúc file của một tài liệu L TEX, phát biểu nào sau đây mô tả đúng vai trò của main.tex ?",
    "options": [
      {
        "label": "A",
        "text": "main.tex dùng để viết toàn bộ nội dung chi tiết của các chương ."
      },
      {
        "label": "B",
        "text": "main.tex chứa các file trung gian sinh ra trong quá trình biên dịch ."
      },
      {
        "label": "C",
        "text": "main.tex đóng vai trò điều phối tài liệu và thực hiện biên dịch ."
      },
      {
        "label": "D",
        "text": "main.tex được dùng để định nghĩa các môi trường trình bày đặc biệt ."
      }
    ],
    "answer": "C",
    "explanation": "Trong một dự án L TEX, main.tex là file trung tâm của tài liệu, chịu trách nhiệm khai báo lớp tài liệu, nạp các cấu hình chung và gọi các file nội dung thông qua các lệnh như \\input hoặc \\include . File này là nơi thực hiện biên dịch ra tài liệu đầu ra và không được dùng để viết nội dung chi tiết của từng chương."
  },
  {
    "id": 117,
    "section": "LaTeX",
    "prompt": "Trong kiến trúc file của một tài liệu L TEX, phát biểu nào sau đây mô tả đúng vai trò của preamble.tex ?",
    "options": [
      {
        "label": "A",
        "text": "preamble.tex dùng để viết nội dung chi tiết của các chương trong tài liệu ."
      },
      {
        "label": "B",
        "text": "preamble.tex là file trung tâm dùng để biên dịch ra tài liệu đầu ra ."
      },
      {
        "label": "C",
        "text": "preamble.tex dùng để cấu hình hệ thống và khai báo các thiết lập chung ."
      },
      {
        "label": "D",
        "text": "preamble.tex chứa các file trung gian phục vụ quá trình đánh số và tham chiếu ."
      }
    ],
    "answer": "C",
    "explanation": "Trong một dự án L TEX, preamble.tex là nơi tập trung các thiết lập chung cho toàn bộ tài liệu, bao gồm khai báo các gói mở rộng, cấu hình bố cục, định nghĩa lệnh và môi trường. File này được nạp trước phần nội dung và không dùng để viết các chương hay mục chi tiết. Do đó, preamble.tex đóng vai trò cấu hình hệ thống của tài liệu."
  },
  {
    "id": 118,
    "section": "LaTeX",
    "prompt": "Trong một dự án L TEX được tổ chức thành nhiều file, lựa chọn nào sau đây mô tả đúng cách sử dụng \\input và \\include ?",
    "options": [
      {
        "label": "A",
        "text": "Dùng \\include cho các đoạn nội dung nhỏ, dùng \\input cho từng chương độc lập ."
      },
      {
        "label": "B",
        "text": "Dùng \\input để nạp file cấu hình, dùng \\include cho các gói mở rộng ."
      },
      {
        "label": "C",
        "text": "Dùng \\input cho các file nội dung nhỏ, dùng \\include cho các chương lớn ."
      },
      {
        "label": "D",
        "text": "\\input và \\include có thể dùng thay thế hoàn toàn cho nhau trong mọi trường hợp ."
      }
    ],
    "answer": "C",
    "explanation": "Trong L TEX, \\input được sử dụng để nạp trực tiếp nội dung từ các file nhỏ như mục hoặc tiểu mục, không tạo file trung gian riêng. Ngược lại, \\include thường được dùng cho các chương lớn, mỗi file được nạp sẽ có file phụ trợ riêng để hỗ trợ biên dịch từng phần. Vì vậy, trong tổ chức dự án lớn, \\input phù hợp cho các phần nhỏ, còn \\include phù hợp cho các chương độc lập."
  },
  {
    "id": 119,
    "section": "LaTeX",
    "prompt": "Trong hệ thống L TEX, phát biểu nào sau đây phản ánh đúng nguyên tắc đánh số tự động trong tài liệu?",
    "options": [
      {
        "label": "A",
        "text": "Các số thứ tự của hình, bảng và công thức cần được gõ thủ công để kiểm soát chính xác ."
      },
      {
        "label": "B",
        "text": "Việc đánh số được cố định ngay từ đầu và không thay đổi khi chỉnh sửa nội dung ."
      },
      {
        "label": "C",
        "text": "Không đánh số thủ công mà để hệ thống tự động quản lý và cập nhật số thứ tự ."
      },
      {
        "label": "D",
        "text": "Đánh số chỉ áp dụng cho chương, không áp dụng cho hình, bảng hay công thức ."
      }
    ],
    "answer": "C",
    "explanation": "Một trong những nguyên tắc quan trọng khi soạn thảo tài liệu bằng L TEX là không đánh số thủ công. Hệ thống L TEX tự động quản lý việc đánh số chương, hình, bảng và công thức, đồng thời tự động cập nhật lại các số thứ tự khi nội dung được thêm, bớt hoặc sắp xếp lại. Nguyên tắc này giúp đảm bảo tính nhất quán và giảm sai sót trong tài liệu."
  },
  {
    "id": 120,
    "section": "LaTeX",
    "prompt": "Trong L TEX, cách đặt lệnh nào sau đây có thể dẫn đến tham chiếu sai khi sử dụng \\ref cho hình hoặc bảng?",
    "options": [
      {
        "label": "A",
        "text": "\\caption{...} \\label{fig:a} ."
      },
      {
        "label": "B",
        "text": "\\label{fig:a} \\caption{...} ."
      },
      {
        "label": "C",
        "text": "\\caption{...} đặt trong môi trường figure ."
      },
      {
        "label": "D",
        "text": "\\label{fig:a} đặt sau phần nội dung hình ."
      }
    ],
    "answer": "B",
    "explanation": "Lệnh \\label dùng để ghi nhận số thứ tự đã được hệ thống gán cho hình hoặc bảng. Số thứ tự này chỉ được xác định sau khi lệnh \\caption được xử lý. Vì vậy, nếu đặt \\label trước \\caption , lệnh \\ref có thể trả về giá trị không chính xác."
  },
  {
    "id": 121,
    "section": "LaTeX",
    "prompt": "Trong L TEX, hệ quả nào sau đây có thể xảy ra khi lệnh \\label được đặt không đúng vị trí trong hình, bảng hoặc công thức?",
    "options": [
      {
        "label": "A",
        "text": "Tài liệu không thể biên dịch thành công ."
      },
      {
        "label": "B",
        "text": "Các lệnh \\ref và \\pageref có thể trả về số không chính xác ."
      },
      {
        "label": "C",
        "text": "Các file trung gian của tài liệu bị xóa tự động ."
      },
      {
        "label": "D",
        "text": "Việc đánh số tự động của toàn bộ tài liệu bị vô hiệu hóa ."
      }
    ],
    "answer": "B",
    "explanation": "Khi \\label được đặt không đúng vị trí, L TEX có thể ghi nhận sai hoặc chưa ghi nhận số thứ tự của đối tượng. Do đó, các lệnh tham chiếu như \\ref và \\pageref có thể trả về giá trị không chính xác, trong khi quá trình biên dịch vẫn diễn ra bình thường."
  },
  {
    "id": 122,
    "section": "LaTeX",
    "prompt": "Một tài liệu L TEX có công thức được gán nhãn bằng lệnh \\label{eq:newton} . Để tham chiếu đến số thứ tự của công thức này trong phần nội dung văn bản, câu lệnh nào sau đây là đúng?",
    "options": [
      {
        "label": "A",
        "text": "\\cite{eq:newton} ."
      },
      {
        "label": "B",
        "text": "\\pageref{eq:newton} ."
      },
      {
        "label": "C",
        "text": "\\ref{eq:newton} ."
      },
      {
        "label": "D",
        "text": "\\number{eq:newton} ."
      }
    ],
    "answer": "C",
    "explanation": "Lệnh \\ref được sử dụng để tham chiếu đến số thứ tự của đối tượng đã được gán nhãn bằng \\label . Trong khi đó, \\pageref trả về số trang chứa đối tượng, \\cite dùng cho tài liệu tham khảo, và \\number không phải là lệnh tham chiếu hợp lệ trong L TEX."
  },
  {
    "id": 123,
    "section": "LaTeX",
    "prompt": "Trong L TEX, lệnh \\numberwithin được sử dụng với mục đích gì?",
    "options": [
      {
        "label": "A",
        "text": "Dùng để đánh số thủ công cho hình, bảng hoặc công thức ."
      },
      {
        "label": "B",
        "text": "Dùng để đặt lại số thứ tự của các đối tượng về 1 khi biên dịch ."
      },
      {
        "label": "C",
        "text": "Dùng để gắn cách đánh số của một đối tượng theo cấp cấu trúc xác định ."
      },
      {
        "label": "D",
        "text": "Dùng để thay đổi hình thức hiển thị của số thứ tự trong tài liệu ."
      }
    ],
    "answer": "C",
    "explanation": "Lệnh \\numberwithin được sử dụng để thiết lập mối quan hệ giữa việc đánh số của một đối tượng (như công thức, hình hoặc bảng) với một cấp cấu trúc nhất định (chẳng hạn chương). Nhờ đó, các đối tượng sẽ được đánh số theo dạng gắn với cấu trúc, ví dụ như (3.1), (3.2) cho các công thức trong Chương 3. Lệnh này giúp đảm bảo tính nhất quán và logic trong việc đánh số tự động."
  },
  {
    "id": 124,
    "section": "LaTeX",
    "prompt": "Trong L TEX, vì sao gói hyperref thường được đặt ở cuối phần preamble ?",
    "options": [
      {
        "label": "A",
        "text": "Vì hyperref chỉ hoạt động khi được nạp sau nội dung tài liệu ."
      },
      {
        "label": "B",
        "text": "Vì hyperref dùng để thay thế các gói cấu hình bố cục khác ."
      },
      {
        "label": "C",
        "text": "Vì hyperref cần được nạp sau các gói khác để tránh xung đột cấu hình ."
      },
      {
        "label": "D",
        "text": "Vì hyperref chỉ áp dụng cho mục lục và không ảnh hưởng phần còn lại ."
      }
    ],
    "answer": "C",
    "explanation": "Gói hyperref can thiệp vào cơ chế tham chiếu và liên kết trong tài liệu. Nếu được nạp trước các gói khác, nó có thể bị ghi đè hoặc gây xung đột cấu hình. Do đó, hyperref thường được đặt ở cuối phần preamble để đảm bảo các liên kết hoạt động ổn định."
  },
  {
    "id": 125,
    "section": "LaTeX",
    "prompt": "Phát biểu nào sau đây mô tả đúng vai trò của các lệnh \\tableofcontents , \\listoffigures và \\listoftables ?",
    "options": [
      {
        "label": "A",
        "text": "Các lệnh này dùng để đánh số thủ công chương, hình và bảng ."
      },
      {
        "label": "B",
        "text": "Các lệnh này dùng để tạo liên kết tham chiếu thay cho \\ref ."
      },
      {
        "label": "C",
        "text": "Các lệnh này dùng để tạo mục lục và các danh mục tự động cho tài liệu ."
      },
      {
        "label": "D",
        "text": "Các lệnh này dùng để cấu hình bố cục trang và định dạng tiêu đề ."
      }
    ],
    "answer": "C",
    "explanation": "Các lệnh \\tableofcontents , \\listoffigures và \\listoftables được sử dụng để tự động tạo mục lục và các danh mục dựa trên cấu trúc và dữ liệu đã được hệ thống ghi nhận trong quá trình biên dịch. Những danh mục này giúp người đọc dễ dàng điều hướng trong tài liệu."
  },
  {
    "id": 126,
    "section": "LaTeX",
    "prompt": "Trong L TEX, để thiết lập hệ thống đánh số trang theo kiểu La mã (i, ii, iii), lệnh nào sau đây được sử dụng?",
    "options": [
      {
        "label": "A",
        "text": "\\setcounter{page}{roman} ."
      },
      {
        "label": "B",
        "text": "\\pagestyle{roman} ."
      },
      {
        "label": "C",
        "text": "\\pagenumbering{roman} ."
      },
      {
        "label": "D",
        "text": "\\thepage{roman} ."
      }
    ],
    "answer": "C",
    "explanation": "Lệnh \\pagenumbering{roman} được sử dụng để thiết lập kiểu đánh số trang theo dạng La mã thường (i, ii, iii...). Các lệnh khác không tồn tại, hoặc không có chức năng thay đổi hệ thống đánh số trang trong L TEX."
  },
  {
    "id": 127,
    "section": "LaTeX",
    "prompt": "Trong L TEX, để thiết lập việc đánh số công thức theo chương (ví dụ công thức (2.1), (2.2) trong Chương 2), lệnh nào sau đây cần được sử dụng?",
    "options": [
      {
        "label": "A",
        "text": "\\setcounter{equation}{chapter} ."
      },
      {
        "label": "B",
        "text": "\\renewcommand{\\theequation} ."
      },
      {
        "label": "C",
        "text": "\\numberwithin{equation}{chapter} ."
      },
      {
        "label": "D",
        "text": "\\addtocounter{equation}{chapter} ."
      }
    ],
    "answer": "C",
    "explanation": "Lệnh \\numberwithin{equation}{chapter} được sử dụng để gắn bộ đếm công thức với bộ đếm chương, từ đó tạo ra hệ đánh số theo dạng chương–số thứ tự. Các lệnh còn lại không tồn tại, hoặc không thiết lập mối quan hệ đánh số giữa hai bộ đếm."
  },
  {
    "id": 128,
    "section": "LaTeX",
    "prompt": "Một tài liệu L TEX sử dụng gói fancyhdr và cần hiển thị số trang ở giữa phần chân trang (footer) của tất cả các trang. Câu lệnh nào sau đây thực hiện đúng yêu cầu này?",
    "options": [
      {
        "label": "A",
        "text": "\\fancyhead[C]{\\thepage} ."
      },
      {
        "label": "B",
        "text": "\\fancyfoot[L]{\\thepage} ."
      },
      {
        "label": "C",
        "text": "\\fancyfoot[C]{\\thepage} ."
      },
      {
        "label": "D",
        "text": "\\pagestyle{plain} ."
      }
    ],
    "answer": "C",
    "explanation": "Gói fancyhdr cho phép tùy chỉnh phần đầu trang (header) và chân trang (footer). Lệnh \\fancyfoot[C]{\\thepage} được dùng để đặt số trang ở vị trí trung tâm của chân trang. Các lệnh khác đặt nội dung ở header, hoặc đặt sai vị trí trong footer, hoặc không thực hiện việc tùy chỉnh theo yêu cầu."
  },
  {
    "id": 129,
    "section": "LaTeX",
    "prompt": "Một tài liệu L TEX sử dụng gói fancyhdr để tùy chỉnh header và footer. Dòng lệnh nào sau đây có thể khiến cấu hình fancyhdr không có hiệu lực?",
    "options": [
      {
        "label": "A",
        "text": "\\pagestyle{fancy} ."
      },
      {
        "label": "B",
        "text": "\\fancyhf{} ."
      },
      {
        "label": "C",
        "text": "\\pagestyle{plain} ."
      },
      {
        "label": "D",
        "text": "\\fancyfoot[C]{\\thepage} ."
      }
    ],
    "answer": "C",
    "explanation": "Khi sử dụng gói fancyhdr , cần đặt kiểu trang là fancy bằng lệnh \\pagestyle{fancy} để kích hoạt cấu hình. Nếu sử dụng \\pagestyle{plain} , hệ thống sẽ quay về kiểu mặc định và bỏ qua các thiết lập của fancyhdr . Do đó, dòng lệnh \\pagestyle{plain} có thể khiến cấu hình header và footer không có hiệu lực."
  },
  {
    "id": 130,
    "section": "LaTeX",
    "prompt": "Một tài liệu L TEX sử dụng gói fancyhdr và cần hiển thị tên chương hiện tại ở phần đầu trang (header) bên trái. Câu lệnh nào sau đây thực hiện đúng yêu cầu này?",
    "options": [
      {
        "label": "A",
        "text": "\\fancyhead[L]{\\thechapter} ."
      },
      {
        "label": "B",
        "text": "\\fancyhead[L]{\\rightmark} ."
      },
      {
        "label": "C",
        "text": "\\fancyhead[L]{\\leftmark} ."
      },
      {
        "label": "D",
        "text": "\\fancyfoot[L]{\\leftmark} ."
      }
    ],
    "answer": "C",
    "explanation": "Trong gói fancyhdr , \\leftmark được dùng để hiển thị tiêu đề cấp cao hơn, thường là tên chương hiện tại. Lệnh \\fancyhead[L]{\\leftmark} đặt nội dung này vào vị trí bên trái của header. Các lựa chọn khác hiển thị sai nội dung, hoặc đặt sai vị trí ở footer, hoặc không phản ánh đúng tên chương."
  },
  {
    "id": 131,
    "section": "LaTeX",
    "prompt": "Một tài liệu L TEX sử dụng gói fancyhdr và cần hiển thị tiêu đề mục (section) hiện tại ở giữa phần chân trang (footer). Câu lệnh nào sau đây thực hiện đúng yêu cầu này?",
    "options": [
      {
        "label": "A",
        "text": "\\fancyhead[C]{\\rightmark} ."
      },
      {
        "label": "B",
        "text": "\\fancyfoot[C]{\\leftmark} ."
      },
      {
        "label": "C",
        "text": "\\fancyfoot[C]{\\rightmark} ."
      },
      {
        "label": "D",
        "text": "\\fancyfoot[C]{\\thesection} ."
      }
    ],
    "answer": "C",
    "explanation": "Trong gói fancyhdr , \\rightmark được sử dụng để hiển thị tiêu đề cấp thấp hơn, thường là tiêu đề mục ( \\section ) hiện tại. Lệnh \\fancyfoot[C]{\\rightmark} đặt nội dung này vào vị trí trung tâm của footer. Các phương án còn lại đặt nội dung ở header, hoặc hiển thị sai cấp tiêu đề, hoặc chỉ hiển thị số thứ tự thay vì tiêu đề."
  },
  {
    "id": 132,
    "section": "LaTeX",
    "prompt": "Trong L TEX, phát biểu nào sau đây mô tả đúng cấu trúc và vai trò các tham số của lệnh \\includegraphics[...]{...} ?",
    "options": [
      {
        "label": "A",
        "text": "Phần trong ngoặc vuông dùng để chỉ tên hoặc đường dẫn file hình ."
      },
      {
        "label": "B",
        "text": "Phần trong ngoặc nhọn dùng để thiết lập kích thước của hình ."
      },
      {
        "label": "C",
        "text": "Phần trong ngoặc vuông thiết lập các tham số, còn ngoặc nhọn chỉ file hình ảnh ."
      },
      {
        "label": "D",
        "text": "Hai phần ngoặc có thể hoán đổi vị trí cho nhau khi sử dụng ."
      }
    ],
    "answer": "C",
    "explanation": "Lệnh \\includegraphics gồm hai thành phần chính: ngoặc vuông [ ] dùng để thiết lập các tham số tùy chọn như width , height , scale , và ngoặc nhọn {} dùng để chỉ tên hoặc đường dẫn file hình ảnh. Hai phần này có vai trò khác nhau và không thể hoán đổi."
  },
  {
    "id": 133,
    "section": "LaTeX",
    "prompt": "Xét lệnh chèn hình sau trong L TEX: \\includegraphics[width=0.6\\textwidth, keepaspectratio]{image.png} Phát biểu nào sau đây mô tả đúng ý nghĩa của các tham số được sử dụng?",
    "options": [
      {
        "label": "A",
        "text": "Hình được phóng to theo tỉ lệ 0.6 và cho phép thay đổi tỉ lệ tự do ."
      },
      {
        "label": "B",
        "text": "Hình có chiều rộng cố định 0.6 cm và chiều cao được tự động điều chỉnh ."
      },
      {
        "label": "C",
        "text": "Hình có chiều rộng bằng 60% chiều rộng dòng văn bản và giữ nguyên tỉ lệ gốc ."
      },
      {
        "label": "D",
        "text": "Hình được đặt vừa khít trang giấy và tự động cắt phần dư ."
      }
    ],
    "answer": "C",
    "explanation": "Tham số width=0.6\\textwidth thiết lập chiều rộng của hình bằng 60% chiều rộng dòng văn bản. Tham số keepaspectratio đảm bảo hình không bị méo, tức là tỉ lệ giữa chiều rộng và chiều cao được giữ nguyên. Các phương án còn lại hiểu sai đơn vị, hoặc hiểu sai cơ chế co giãn và tỉ lệ của hình ảnh."
  },
  {
    "id": 134,
    "section": "LaTeX",
    "prompt": "Để chèn hình image.png với chiều rộng bằng 60% chiều rộng vùng văn bản, giữ nguyên tỉ lệ, có chú thích “Sơ đồ hệ thống” và nhãn fig:system , đoạn lệnh nào sau đây là đúng?",
    "options": [
      {
        "label": "A",
        "text": "\\includegraphics[width=0.6,keepaspectratio]{image.png} \\caption{Sơ đồ hệ thống}\\label{fig:system} ."
      },
      {
        "label": "B",
        "text": "\\includegraphics[width=0.6,keepaspectratio]{image.png} \\caption{Sơ đồ hệ thống}\\label{fig:systems} ."
      },
      {
        "label": "C",
        "text": "\\includegraphics[width=0.6\\textwidth,keepaspectratio]{image.png} \\caption{Sơ đồ hệ thống}\\label{fig:system} ."
      },
      {
        "label": "D",
        "text": "\\includegraphics[width=0.6\\textwidth,keepaspectratio]{image.png} \\caption{Sơ đồ hệ thống.}\\label{fig:system} ."
      }
    ],
    "answer": "C",
    "explanation": "Yêu cầu đặt ra gồm bốn thành phần: (i) width=0.6\\textwidth , (ii) có keepaspectratio , (iii) chú thích đúng “Sơ đồ hệ thống”, và (iv) nhãn đúng fig:system . Phương án đúng là phương án thỏa đồng thời cả bốn điều kiện. Các phương án còn lại sai do thay đổi giá trị width , sai nhãn, hoặc sai nội dung chú thích."
  },
  {
    "id": 135,
    "section": "LaTeX",
    "prompt": "Xét đoạn mã sau trong L TEX: \\includegraphics[width=0.6\\textwidth,keepaspectratio]{image.png} \\caption{cap:system} \\label{fig:system} Để tham chiếu đến hình trên trong phần nội dung văn bản, lệnh nào sau đây cần được sử dụng?",
    "options": [
      {
        "label": "A",
        "text": "\\pageref{cap:system} ."
      },
      {
        "label": "B",
        "text": "\\ref{cap:system} ."
      },
      {
        "label": "C",
        "text": "\\ref{cap:system} ."
      },
      {
        "label": "D",
        "text": "\\pageref{fig:system} ."
      }
    ],
    "answer": "C",
    "explanation": "Nhãn fig:system được gán cho hình thông qua lệnh \\label . Để tham chiếu đến số thứ tự của hình trong nội dung văn bản, cần sử dụng lệnh \\ref{fig:system} . Các lệnh khác tham chiếu sai đối tượng, hoặc không có chức năng tham chiếu hình trong L TEX."
  },
  {
    "id": 136,
    "section": "LaTeX",
    "prompt": "Trong L TEX, để tạo danh mục tài liệu tham khảo trong khi sử dụng \\cite để trích dẫn trong nội dung, thành phần nào sau đây là cần thiết?",
    "options": [
      {
        "label": "A",
        "text": "Gói cite để tự động sinh danh mục tài liệu tham khảo ."
      },
      {
        "label": "B",
        "text": "Môi trường thebibliography để tạo danh mục tài liệu tham khảo ."
      },
      {
        "label": "C",
        "text": "Gói hyperref để quản lý danh sách tài liệu ."
      },
      {
        "label": "D",
        "text": "Gói graphicx để hiển thị tài liệu tham khảo ."
      }
    ],
    "answer": "B",
    "explanation": "Trong L TEX, danh mục tài liệu tham khảo được tạo bằng môi trường thebibliography . Gói cite chỉ có tác dụng cải thiện cách hiển thị các trích dẫn dạng số khi sử dụng lệnh \\cite , chứ không có chức năng sinh danh mục tài liệu tham khảo. Do đó, để có danh mục tài liệu tham khảo hoàn chỉnh, cần sử dụng thebibliography việc có dùng gói cite hay không."
  },
  {
    "id": 137,
    "section": "LaTeX",
    "prompt": "Trong L TEX, lệnh \\renewcommand{\\chaptername}{...} được dùng để làm gì?",
    "options": [
      {
        "label": "A",
        "text": "Thay đổi cách đánh số chương ."
      },
      {
        "label": "B",
        "text": "Thay đổi tên hiển thị của chương."
      },
      {
        "label": "C",
        "text": "Định dạng kiểu chữ của tiêu đề chương ."
      },
      {
        "label": "D",
        "text": "Điều chỉnh khoảng cách giữa tiêu đề chương và nội dung ."
      }
    ],
    "answer": "B",
    "explanation": "Lệnh \\renewcommand{\\chaptername} được sử dụng để thay đổi tên hiển thị mặc định của chương trong L TEX, chẳng hạn đổi “Chapter” sang “Chương”. Lệnh này không ảnh hưởng đến cách đánh số, kiểu chữ hay khoảng cách trình bày của tiêu đề chương."
  },
  {
    "id": 138,
    "section": "LaTeX",
    "prompt": "Một tài liệu L TEX có cấu hình tiêu đề chương bằng các lệnh: \\titleformat{\\chapter}{...}{...}{...}{...} \\titlespacing*{\\chapter}{...}{...}{...} nhưng khi biên dịch, L TEX báo lỗi Undefined control sequence ngay tại dòng \\titleformat{\\chapter} . Nguyên nhân hợp lý nhất của lỗi này là gì?",
    "options": [
      {
        "label": "A",
        "text": "Chưa khai báo lệnh \\chapter trong tài liệu ."
      },
      {
        "label": "B",
        "text": "Chưa nạp gói hỗ trợ định dạng titlesec ."
      },
      {
        "label": "C",
        "text": "Lớp tài liệu đang dùng không hỗ trợ cấu trúc chương ."
      },
      {
        "label": "D",
        "text": "Lệnh cấu hình tiêu đề chương phải đặt sau \\begin{document} ."
      }
    ],
    "answer": "B",
    "explanation": "Các lệnh \\titleformat và \\titlespacing* không thuộc hệ lệnh mặc định của L TEX, mà được cung cấp bởi gói titlesec . Nếu không nạp gói này bằng lệnh \\usepackage{titlesec} , L TEX sẽ báo lỗi Undefined control sequence khi cấu hình tiêu đề chương."
  },
  {
    "id": 139,
    "section": "LaTeX",
    "prompt": "Trong L TEX, để hiển thị tiêu đề chương dưới dạng “Chương 1”, “Chương 2”, . . . , người soạn thảo sử dụng lệnh \\renewcommand{\\chaptername}{Chương} . Sau khi biên dịch, nhận định nào sau đây về mục lục là đúng nhất ?",
    "options": [
      {
        "label": "A",
        "text": "Mục lục tự động hiển thị chữ “Chương” trước số chương khi tiêu đề chương được đổi tên ."
      },
      {
        "label": "B",
        "text": "Mục lục chỉ hiển thị chữ “Chương” khi có gói hỗ trợ định dạng riêng cho mục lục ."
      },
      {
        "label": "C",
        "text": "Mục lục luôn hiển thị nội dung giống hệt tiêu đề chương sau khi biên dịch tài liệu ."
      },
      {
        "label": "D",
        "text": "Không tự động làm thay đổi cách hiển thị chương trong mục lục ."
      }
    ],
    "answer": "D",
    "explanation": "Lệnh \\renewcommand{\\chaptername} chỉ tác động đến tiêu đề chương trong nội dung. Mục lục được xây dựng theo cơ chế và cấu hình riêng, nên không tự động thay đổi theo tiêu đề chương nếu không có cấu hình bổ sung."
  },
  {
    "id": 140,
    "section": "LaTeX",
    "prompt": "Trong L TEX, người soạn thảo muốn tiêu đề chương hiển thị theo dạng Chương 1: Tên chương . Cách cấu hình nào sau đây là đúng ?",
    "options": [
      {
        "label": "A",
        "text": "\\renewcommand{\\thechapter}{\\arabic{chapter}:} ."
      },
      {
        "label": "B",
        "text": "\\titleformat{\\chapter}{...}{\\chaptername~\\thechapter:}{...} ."
      },
      {
        "label": "C",
        "text": "\\renewcommand{\\chaptername}{Chương:} ."
      },
      {
        "label": "D",
        "text": "\\titlespacing*{\\chapter}{...}{...}{:} ."
      }
    ],
    "answer": "B",
    "explanation": "Dấu hai chấm sau số chương thuộc về phần nhãn hiển thị của tiêu đề chương. Phần nhãn này được cấu hình trong tham số thứ ba của lệnh \\titleformat{\\chapter} , không thuộc về cách đánh số chương ( \\thechapter ) và cũng không liên quan đến khoảng cách trình bày."
  }
];
