import InMemoryItemRepository from "./infra/repositories/InMemoryItemRepository.js";
import CreateItemUseCase from "./usecases/item/CreateItemUseCase.js";
import ListItemsUseCase from "./usecases/item/ListItemsUseCase.js";
import GetItemUseCase from "./usecases/item/GetItemUseCase.js";
import UpdateItemUseCase from "./usecases/item/UpdateItemUseCase.js";
import DeleteItemUseCase from "./usecases/item/DeleteItemUseCase.js";
import SeedItemsUseCase from "./usecases/item/SeedItemsUseCase.js";
import ItemController from "./interfaces/http/controllers/ItemController.js";
import createItemRouter from "./interfaces/http/routes/itemRoutes.js";

export function buildContainer() {
  // 더미 초기 데이터
  const initialData = [
    {
      title: "API 설계",
      description: "리소스/경로/메서드 정의",
      done: true,
      tags: ["planning"],
    },
    {
      title: "엔드포인트 구현",
      description: "CRUD 및 필터 추가",
      done: false,
      tags: ["coding"],
    },
  ];

  const repository = new InMemoryItemRepository();
  repository.seed(initialData);

  const listItemsUC = new ListItemsUseCase({ repository });
  const getItemUC = new GetItemUseCase({ repository });
  const createItemUC = new CreateItemUseCase({ repository });
  const updateItemUC = new UpdateItemUseCase({ repository });
  const deleteItemUC = new DeleteItemUseCase({ repository });
  const seedItemsUC = new SeedItemsUseCase({ repository });

  const controller = new ItemController({
    listItemsUC,
    getItemUC,
    createItemUC,
    updateItemUC,
    deleteItemUC,
    seedItemsUC,
  });

  const itemRouter = createItemRouter(controller);
  return { itemRouter };
}
