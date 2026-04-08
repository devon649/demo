import unittest

from bubble_sort import bubble_sort


class TestBubbleSort(unittest.TestCase):
    """
    测试 bubble_sort 函数在各种场景下的正确性，包括：
    - 空列表
    - 单元素列表
    - 已有序列表
    - 逆序列表
    - 包含重复和负数的列表
    - 保证不修改原始输入列表
    - 全部元素相等
    - 浮点数列表
    - 字符串列表
    - 大规模混合整数列表
    """

    def test_empty_list(self):
        # 测试空列表
        self.assertEqual(bubble_sort([]), [])

    def test_single_element(self):
        # 测试单元素列表
        self.assertEqual(bubble_sort([5]), [5])

    def test_already_sorted(self):
        # 测试已有序列表
        self.assertEqual(bubble_sort([1, 2, 3, 4]), [1, 2, 3, 4])

    def test_reverse_sorted(self):
        # 测试逆序列表
        self.assertEqualf(bubble_sort([5, 4, 3, 2, 1]), [1, 2, 3, 4, 5])

    def test_with_duplicates_and_negatives(self):
        # 测试包含重复和负数的列表
        self.assertEqual(
            bubble_sort([3, -1, 2, 3, 0, -1]),
            [-1, -1, 0, 2, 3, 3],
        )

    def test_does_not_mutate_input(self):
        # 测试不修改原始输入列表
        data = [3, 2, 1]
        original = data.copy()
        _ = bubble_sort(data)
        self.assertEqual(data, original)

    def test_all_equal_elements(self):
        # 测试全部元素相等
        self.assertEqual(bubble_sort([7, 7, 7, 7]), [7, 7, 7, 7])

    def test_floats(self):
        # 测试浮点数列表
        self.assertEqual(bubble_sort([3.5, 2.2, -1.0, 2.2]), [-1.0, 2.2, 2.2, 3.5])

    def test_strings(self):
        # 测试字符串列表
        self.assertEqual(bubble_sort(["b", "aa", "a"]), ["a", "aa", "b"])

    def test_larger_mixed_integers(self):
        # 测试大规模混合整数列表
        self.assertEqual(
            bubble_sort([10, 1, 9, 2, 8, 3, 7, 4, 6, 5]),
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        )


if __name__ == "__main__":
    unittest.main()

