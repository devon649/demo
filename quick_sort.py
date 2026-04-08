from typing import List, TypeVar

T = TypeVar("T")


def quick_sort(arr: List[T]) -> List[T]:
    """
    使用快速排序对数据进行升序排序，并返回一个新列表。

    该函数不会修改传入的原始列表。
    """
    try:
        data = list(arr)  # 创建原始数组的一个副本，保证不修改输入数据
    except Exception as e:
        raise TypeError("输入数据无法被转换为列表，请检查输入类型。") from e

    if len(data) <= 1:
        # 若列表为空或只有一个元素，直接返回（递归出口）
        return data

    pivot = data[len(data) // 2]  # 选择中间位置元素作为枢轴
    left = [x for x in data if x < pivot]     # 小于枢轴的元素
    middle = [x for x in data if x == pivot]  # 等于枢轴的元素（包含所有与枢轴相等的元素，保证稳定排序）
    right = [x for x in data if x > pivot]    # 大于枢轴的元素

    # 递归排序左右两边，再拼接结果，返回新的有序列表
    return quick_sort(left) + middle + quick_sort(right)

