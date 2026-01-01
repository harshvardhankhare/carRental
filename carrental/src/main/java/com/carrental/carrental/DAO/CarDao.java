package com.carrental.carrental.DAO;

import com.carrental.carrental.HibernateUtil;
import com.carrental.carrental.entity.Car;

import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class CarDao {

    public void saveCar(Car car){
        Transaction tx = null;
        try(Session session = HibernateUtil.getSessionFactory().openSession()) {
                    tx= session.beginTransaction();
                    session.persist(car);
                    tx.commit();
        }
    }

    public List<Car> getAll(){
        Session session = HibernateUtil.getSessionFactory().openSession();
        List<Car> cars = session.createQuery("from Car", Car.class).list();
        session.close();
        return cars;
    }


}
