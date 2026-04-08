from typing import List, TypeVar

T = TypeVar("T")


def bubble_sort(arr: List[T]) -> List[T]:
    """
    使用冒泡排序对数据进行升序排序，并返回一个新列表。

    该函数不会修改传入的原始列表。
    """
    a = list(arr)  # 不修改调用方传入的列表
    n = len(a)
    for i in range(n):
        swapped = False
        # 每轮外层循环结束后，a[: n-i] 中的最大元素会被交换到末尾
        for j in range(0, n - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break
    return a

