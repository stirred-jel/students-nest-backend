import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common'
import { CreateStudentDto } from './dto/create-student.dto'
import { UpdateStudentDto } from './dto/update-student.dto'
import { Student } from './entities/student.entity'

@Injectable()
export class StudentsService implements OnModuleInit {
  private students: Student[] = []
  private maxId: number = 0

  onModuleInit() {
    this.students.push({
      id: ++this.maxId,
      index: 32480,
      firstName: 'Łukasz',
      lastName: 'Kąśliwy',
    })

    this.students.push({
      id: ++this.maxId,
      index: 32481,
      firstName: 'Marek',
      lastName: 'Nowak',
    })

    this.students.push({
      id: ++this.maxId,
      index: 32482,
      firstName: 'Zenon',
      lastName: 'Zawada',
    })
  }

  create(createStudentDto: CreateStudentDto): Student {
    const student: Student = {
      id: ++this.maxId,
      ...createStudentDto,
    }

    this.students.push(student)

    return student
  }

  findAll(): Student[] {
    return this.students
  }

  findOne(id: number): Student {
    const idx = this.findIndexIfExists(id)

    return this.students[idx]
  }

  update(id: number, updateStudentDto: UpdateStudentDto): Student {
    const idx = this.findIndexIfExists(id)

    this.students[idx] = {
      ...this.students[idx],
      ...updateStudentDto,
    }

    return this.students[idx]
  }

  replace(id: number, student: Student): Student {
    const idx = this.findIndexIfExists(id)

    this.students[idx] = {
      ...student,
      id: id,
    };

    return this.students[idx];
  }

  remove(id: number): Student {
    const idx = this.findIndexIfExists(id);

    const removedStudent = this.students[idx];
    this.students.splice(idx, 1);

    return removedStudent;
  }

  private findIndexIfExists(id: number): number {
    const idx = this.students.findIndex((student) => student.id === id);

    if (idx === -1) {
      throw new NotFoundException('No such student.');
    }

    return idx;
  }
}
